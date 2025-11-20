import { Product } from "@/types";
import Papa from "papaparse";

const SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL;

export async function getProducts(): Promise<Product[]> {
    if (!SHEET_URL) {
        console.warn("No Google Sheet URL provided, using mock data.");
        return MOCK_PRODUCTS;
    }

    try {
        const response = await fetch(SHEET_URL, { next: { revalidate: 60 } });
        const csvText = await response.text();

        const { data } = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
        });

        return data.map((row: any, index: number) => {
            // Handle price parsing carefully (e.g. "R$ 1.200,00" -> 1200.00)
            const priceString = row["Preço"] || row["price"] || "0";
            const cleanPrice = priceString.toString().replace("R$", "").trim();
            // If format is 1.200,00 (Brazilian), remove dots and replace comma with dot
            // If format is 1,200.00 (US), remove commas
            let price = 0;
            if (cleanPrice.includes(",") && cleanPrice.includes(".")) {
                if (cleanPrice.indexOf(",") > cleanPrice.indexOf(".")) {
                    // 1.200,00
                    price = parseFloat(cleanPrice.replace(/\./g, "").replace(",", "."));
                } else {
                    // 1,200.00
                    price = parseFloat(cleanPrice.replace(/,/g, ""));
                }
            } else if (cleanPrice.includes(",")) {
                // 1200,00
                price = parseFloat(cleanPrice.replace(",", "."));
            } else {
                price = parseFloat(cleanPrice);
            }

            return {
                id: String(index),
                name: row["Nome"] || row["name"] || row["Title"] || row["title"] || "Produto sem nome",
                description: row["Descrição"] || row["description"] || row["Description"] || row["description"] || "",
                price: isNaN(price) ? 0 : price,
                category: row["Categoria"] || row["Category"] || row["category"] || "Outros",
                isSold: (row["Vendido"] || row["sold"] || row["Sold"] || "").toLowerCase() === "sim" || (row["Vendido"] || row["sold"] || row["Sold"] || "").toLowerCase() === "true",
                images: (row["Imagens"] || row["images"] || row["Images"] || "")
                    .split(",")
                    .map((url: string) => url.trim())
                    .filter((url: string) => url.length > 0)
                    .map((url: string) => {
                        let cleanUrl = url;

                        // If it's a remote URL, return as is
                        if (cleanUrl.startsWith("http") || cleanUrl.startsWith("https")) {
                            return cleanUrl;
                        }

                        // If path contains "images/", extract from there to fix prefixes like "public/", "publicc/", etc.
                        const imagesIndex = cleanUrl.indexOf("images/");
                        if (imagesIndex !== -1) {
                            return "/" + cleanUrl.substring(imagesIndex);
                        }

                        // If it doesn't have "images/" and doesn't start with "/", assume it's a filename in images folder
                        if (!cleanUrl.startsWith("/")) {
                            cleanUrl = `/images/${cleanUrl}`;
                        }

                        // If no extension is found, append .webp as default
                        if (!cleanUrl.match(/\.[a-zA-Z0-9]+$/)) {
                            cleanUrl += ".webp";
                        }

                        return cleanUrl;
                    })
                    .filter((url: string) => {
                        if (url.startsWith("/")) return true; // Allow local paths
                        try {
                            new URL(url);
                            return true;
                        } catch {
                            return false;
                        }
                    }),
            };
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

const MOCK_PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Câmera Sony Alpha a6400",
        description: "Câmera mirrorless em perfeito estado, pouco uso. Acompanha lente do kit 16-50mm.",
        price: 4500.00,
        category: "Fotografia",
        isSold: false,
        images: [
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        ]
    },
    {
        id: "2",
        name: "MacBook Pro M1 2020",
        description: "MacBook Pro 13 polegadas, chip M1, 8GB RAM, 256GB SSD. Bateria com 95% de saúde.",
        price: 6200.00,
        category: "Computadores",
        isSold: true,
        images: [
            "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        ]
    },
    {
        id: "3",
        name: "Monitor Dell Ultrasharp 27\"",
        description: "Monitor 4K USB-C, ideal para designers. Sem dead pixels.",
        price: 2100.00,
        category: "Periféricos",
        isSold: false,
        images: [
            "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        ]
    },
    {
        id: "4",
        name: "Teclado Mecânico Keychron K2",
        description: "Switch Brown, RGB, Bluetooth. Acompanha caixa original.",
        price: 650.00,
        category: "Periféricos",
        isSold: false,
        images: [
            "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        ]
    }
];

"use client";

import { useState, useMemo } from "react";
import { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";

interface StoreProps {
    initialProducts: Product[];
}

export function Store({ initialProducts }: StoreProps) {
    const [selectedCategory, setSelectedCategory] = useState("Todos");

    // Extract unique categories
    const categories = useMemo(() => {
        const cats = new Set(initialProducts.map((p) => p.category));
        return ["Todos", ...Array.from(cats).sort()];
    }, [initialProducts]);

    // Filter products
    const filteredProducts = useMemo(() => {
        if (selectedCategory === "Todos") return initialProducts;
        return initialProducts.filter((p) => p.category === selectedCategory);
    }, [initialProducts, selectedCategory]);

    return (
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
            {/* Filter Header */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <h2 className="text-2xl font-semibold text-white">
                    {selectedCategory === "Todos" ? "Todos os Itens" : selectedCategory}
                </h2>

                <div className="flex flex-wrap justify-center gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${selectedCategory === category
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 scale-105"
                                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-6 flex items-center justify-between text-sm text-gray-500">
                <span>Mostrando {filteredProducts.length} produtos</span>
                {selectedCategory !== "Todos" && (
                    <button
                        onClick={() => setSelectedCategory("Todos")}
                        className="text-emerald-500 hover:text-emerald-400 transition-colors"
                    >
                        Limpar filtro
                    </button>
                )}
            </div>

            <ProductGrid products={filteredProducts} />
        </div>
    );
}

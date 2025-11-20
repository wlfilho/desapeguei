import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Desapeguei! | Produtos Usados",
  description: "Venda de produtos usados de segunda mão em ótimo estado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        {children}
        <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Desapeguei!. Todos os direitos reservados.</p>
        </footer>
      </body>
    </html>
  );
}

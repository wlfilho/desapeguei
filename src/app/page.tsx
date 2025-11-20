import { getProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { ShareButtons } from "@/components/ShareButtons";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-emerald-900/20 to-transparent pb-12 pt-24 sm:pt-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Desapeguei!
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-400">
            Produtos de qualidade que buscam um novo lar. Confira abaixo a lista de itens disponíveis,
            todos em excelente estado de conservação.
          </p>

          <ShareButtons />
        </div>
      </div>

      {/* Products Section */}
      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-white">Itens Disponíveis</h2>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-gray-400">
            {products.length} produtos
          </span>
        </div>

        <ProductGrid products={products} />
      </div>
    </main>
  );
}

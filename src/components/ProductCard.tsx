"use client";

import { Product } from "@/types";
import Image from "next/image";
import { MessageCircle, Camera, Eye } from "lucide-react";

interface ProductCardProps {
    product: Product;
    onOpenGallery: () => void;
}

export function ProductCard({ product, onOpenGallery }: ProductCardProps) {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511999999999";
    const message = encodeURIComponent(`Olá! Tenho interesse no produto: ${product.name}`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

    return (
        <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white/5 border border-white/10 shadow-lg transition-all hover:shadow-xl hover:border-white/20 hover:-translate-y-1">
            {/* Image Container */}
            <div
                className="relative aspect-square cursor-pointer overflow-hidden bg-gray-800"
                onClick={() => onOpenGallery()}
            >
                {product.images[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-500 bg-gray-900">
                        <Camera size={48} className="opacity-20" />
                    </div>
                )}

                {product.isSold && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-10">
                        <span className="rotate-[-12deg] rounded-lg border-4 border-red-500 px-4 py-2 text-2xl font-bold text-red-500 uppercase tracking-widest shadow-lg">
                            Vendido
                        </span>
                    </div>
                )}

                {!product.isSold && product.images.length > 0 && (
                    <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                        <Camera size={14} />
                        <span>{product.images.length} fotos</span>
                    </div>
                )}

                <div className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10">
                    {product.category}
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-xl font-semibold text-white line-clamp-1" title={product.name}>
                    {product.name}
                </h3>

                <p className="mb-4 flex-1 text-sm text-gray-400 line-clamp-3 leading-relaxed">
                    {product.description}
                </p>

                <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-white/5">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Preço</span>
                        <span className="text-2xl font-bold text-emerald-400">
                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                        </span>
                    </div>

                    {!product.isSold ? (
                        <button
                            onClick={() => onOpenGallery()}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 active:bg-emerald-700 active:scale-95"
                        >
                            <Eye size={18} />
                            Ver mais
                        </button>
                    ) : (
                        <button
                            disabled
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/5 px-4 py-3 text-sm font-medium text-gray-500 cursor-not-allowed border border-white/5"
                        >
                            Indisponível
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

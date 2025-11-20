"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MessageCircle, Send } from "lucide-react";
import { Product } from "@/types";

interface ImageModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
}

export function ImageModal({ isOpen, onClose, product }: ImageModalProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Reset index when modal opens
    useEffect(() => {
        if (isOpen) {
            setCurrentIndex(0);
        }
    }, [isOpen, product]);

    // Handle keyboard navigation
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!isOpen) return;

        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") prevSlide();
        if (e.key === "ArrowRight") nextSlide();
    }, [isOpen, onClose]);

    useEffect(() => {
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    if (!isOpen || !product) return null;

    const images = product.images;

    const nextSlide = () => {
        if (images.length > 1) {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }
    };

    const prevSlide = () => {
        if (images.length > 1) {
            setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
        }
    };

    // WhatsApp Buy Link
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511999999999";
    const buyMessage = encodeURIComponent(`Olá! Tenho interesse no produto: ${product.name}`);
    const buyLink = `https://wa.me/${whatsappNumber}?text=${buyMessage}`;

    // Social Share Links
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = encodeURIComponent(`Olha só esse ${product.name} que está a venda! Preço: ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}`);

    const shareWhatsapp = `https://wa.me/?text=${shareText} ${pageUrl}`;
    const shareTelegram = `https://t.me/share/url?url=${pageUrl}&text=${shareText}`;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 transition-all duration-300"
            onClick={onClose}
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-2.5 text-white transition-all hover:bg-white/20 hover:rotate-90 md:right-8 md:top-8"
            >
                <X size={24} />
            </button>

            <div
                className="relative w-full max-w-6xl bg-[#111] rounded-none sm:rounded-3xl overflow-hidden shadow-2xl border-x-0 sm:border border-white/10 flex flex-col md:flex-row h-[100dvh] md:h-[80vh]"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Left Column: Image Slider */}
                <div className="relative w-full md:w-3/5 bg-black/50 flex flex-col h-[55vh] md:h-full border-b md:border-b-0 md:border-r border-white/10">
                    {/* Main Image Area */}
                    <div className="relative flex-1 w-full overflow-hidden group bg-[url('/grid.svg')] bg-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />

                        <Image
                            src={images[currentIndex]}
                            alt={`${product.name} - Foto ${currentIndex + 1}`}
                            fill
                            className="object-contain p-0 sm:p-4 md:p-8 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, 60vw"
                            priority
                        />

                        {/* Navigation Buttons */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur-md border border-white/10 transition-all hover:bg-white/10 hover:scale-110 active:scale-95"
                                >
                                    <ChevronLeft size={24} />
                                </button>

                                <button
                                    onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur-md border border-white/10 transition-all hover:bg-white/10 hover:scale-110 active:scale-95"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Thumbnails Strip */}
                    {images.length > 1 && (
                        <div className="flex items-center justify-center gap-3 p-4 bg-[#050505] border-t border-white/5 overflow-x-auto scrollbar-hide">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                                    className={`relative h-14 w-14 md:h-16 md:w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${idx === currentIndex
                                        ? "border-emerald-500 opacity-100 scale-105 shadow-lg shadow-emerald-900/20"
                                        : "border-transparent opacity-40 hover:opacity-80 hover:scale-105"
                                        }`}
                                >
                                    <Image
                                        src={img}
                                        alt={`Thumbnail ${idx + 1}`}
                                        fill
                                        className="object-cover"
                                        sizes="64px"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Column: Product Details */}
                <div className="flex flex-col p-6 md:p-10 md:w-2/5 overflow-y-auto bg-[#111]">
                    <div className="mb-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">{product.name}</h2>
                        <div className="flex items-center gap-4">
                            <span className="text-3xl font-bold text-emerald-400 tracking-tight">
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                            </span>
                            {product.isSold && (
                                <span className="rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-sm font-medium text-red-500">
                                    Vendido
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="prose prose-invert prose-p:text-gray-400 prose-p:leading-relaxed mb-8 flex-1 overflow-y-auto custom-scrollbar pr-2">
                        <p className="whitespace-pre-line text-base">
                            {product.description}
                        </p>
                    </div>

                    <div className="mt-auto space-y-6 pt-6 border-t border-white/5">
                        {/* Buy Button */}
                        {!product.isSold ? (
                            <a
                                href={buyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 text-lg font-bold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-[0.98]"
                            >
                                <MessageCircle size={24} className="transition-transform group-hover:scale-110" />
                                Quero Comprar
                            </a>
                        ) : (
                            <button disabled className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-6 py-4 text-lg font-bold text-gray-500 cursor-not-allowed border border-white/5">
                                Produto Indisponível
                            </button>
                        )}

                        {/* Social Share */}
                        <div>
                            <p className="mb-3 text-xs font-semibold text-gray-500 uppercase tracking-widest">Compartilhar</p>
                            <div className="grid grid-cols-2 gap-3">
                                <a
                                    href={shareWhatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366]/10 px-4 py-3 text-[#25D366] transition-all hover:bg-[#25D366]/20 hover:scale-[1.02]"
                                >
                                    <MessageCircle size={18} />
                                    <span className="font-medium">WhatsApp</span>
                                </a>
                                <a
                                    href={shareTelegram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-lg bg-[#0088cc]/10 px-4 py-3 text-[#0088cc] transition-all hover:bg-[#0088cc]/20 hover:scale-[1.02]"
                                >
                                    <Send size={18} />
                                    <span className="font-medium">Telegram</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

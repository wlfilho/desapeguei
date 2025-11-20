"use client";

import { Facebook, MessageCircle, Send, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

export function ShareButtons() {
    const [url, setUrl] = useState("");

    useEffect(() => {
        if (typeof window !== "undefined") {
            setUrl(window.location.href);
        }
    }, []);

    if (!url) return null;

    const shareText = encodeURIComponent("Confira os desapegos do William! Produtos incríveis com ótimos preços.");
    const shareUrl = encodeURIComponent(url);

    const links = [
        {
            name: "WhatsApp",
            icon: MessageCircle,
            href: `https://wa.me/?text=${shareText} ${shareUrl}`,
            color: "hover:bg-[#25D366] hover:text-white text-[#25D366] bg-[#25D366]/10",
        },
        {
            name: "Facebook",
            icon: Facebook,
            href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
            color: "hover:bg-[#1877F2] hover:text-white text-[#1877F2] bg-[#1877F2]/10",
        },
        {
            name: "Telegram",
            icon: Send,
            href: `https://t.me/share/url?url=${shareUrl}&text=${shareText}`,
            color: "hover:bg-[#0088cc] hover:text-white text-[#0088cc] bg-[#0088cc]/10",
        },
    ];

    return (
        <div className="mt-8 flex flex-col items-center gap-3 animate-fade-in">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Share2 size={14} />
                Compartilhar página
            </p>
            <div className="flex gap-3">
                {links.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${link.color}`}
                        aria-label={`Compartilhar no ${link.name}`}
                    >
                        <link.icon size={18} />
                        <span className="hidden sm:inline">{link.name}</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

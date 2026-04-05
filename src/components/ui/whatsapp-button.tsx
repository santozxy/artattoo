"use client";

import { MessageCircleMore } from "lucide-react";
import Link from "next/link";

interface WhatsappButtonProps {
  phone: string;
  message?: string | null;
}

export function WhatsappButton({ phone, message }: WhatsappButtonProps) {
  const base = `https://wa.me/${phone}`;
  const href = message ? `${base}?text=${encodeURIComponent(message)}` : base;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Entrar em contato pelo WhatsApp"
    >
      <div className="flex items-center rounded-full border border-primary/40 bg-primary px-3 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105">
        <MessageCircleMore className="size-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 transition-all duration-400 font-medium sm:inline whitespace-nowrap">
          Falar no WhatsApp
        </span>
      </div>
    </Link>
  );
}

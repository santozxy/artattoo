"use client";

import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";

interface WhatsappButtonProps {
  phone: string;
}

export function WhatsappButton({ phone }: WhatsappButtonProps) {
  return (
    <Link
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Entrar em contato pelo WhatsApp"
    >
      <div className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500 px-5 py-3.5 text-white shadow-lg shadow-emerald-900/30 transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:shadow-emerald-900/40">
        <MessageCircleIcon className="size-5" />
        <span className="hidden font-medium sm:inline">Falar no WhatsApp</span>
      </div>
    </Link>
  );
}

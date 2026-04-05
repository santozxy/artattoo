"use client";

import { Button } from "@/components/ui/button";
import { ArrowRightIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";

interface CtaSectionProps {
  slug: string;
  whatsappPhone?: string;
}

export function CtaSection({ slug, whatsappPhone }: CtaSectionProps) {
  return (
    <section
      id="cta"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-primary/5 to-transparent p-8 sm:p-12">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl" />

        <div className="relative z-10 text-center space-y-6">
          <h2 className="font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pronto para sua próxima tattoo?
          </h2>

          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Entre em contato e vamos transformar sua ideia em arte.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href={`/${slug}/budget`}>
              <Button
                size="lg"
                className="min-w-50 text-base font-semibold shadow-lg shadow-primary/25"
              >
                Solicitar orçamento
                <ArrowRightIcon className="ml-2 size-4" />
              </Button>
            </Link>

            {whatsappPhone && (
              <Link
                href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Olá 👋, vi sua página no Artattoo e gostaria de mais informações. Você pode me ajudar?`)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="min-w-50 border-emerald-500/50 bg-emerald-500/20 text-emerald-600 hover:bg-emerald-500/20 hover:text-emerald-700"
                >
                  <MessageCircleIcon className="mr-2 size-5" />
                  Falar no WhatsApp
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

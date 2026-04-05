"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="relative border-t border-border/30 py-24 md:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 h-100 w-150 -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        {/* Tattoo-like decorative lines */}
        <svg
          className="absolute bottom-0 left-0 w-full opacity-[0.03]"
          height="200"
          viewBox="0 0 1200 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 100 Q300 50 600 100 Q900 150 1200 100" stroke="currentColor" strokeWidth="1" className="text-primary" fill="none" />
          <path d="M0 120 Q300 70 600 120 Q900 170 1200 120" stroke="currentColor" strokeWidth="0.5" className="text-primary" fill="none" />
          <path d="M0 80 Q300 30 600 80 Q900 130 1200 80" stroke="currentColor" strokeWidth="0.5" className="text-primary" fill="none" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Pronto para transformar seu estúdio?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Junte-se a mais de 2.500 tatuadores que já usam o Artattoo para
          organizar e escalar seus negócios. Comece grátis hoje.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="group h-14 gap-2 rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/90 hover:shadow-primary/30"
          >
            <Link href="/register">
              Comece Grátis por 15 Dias
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 gap-2 rounded-xl border-border/60 px-8 text-base text-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5"
          >
            <Link
              href={`https://wa.me/5586998480162?text=${encodeURIComponent('Olá 👋, gostaria de falar com um especialista sobre o Artattoo. Pode me ajudar?')}`}
              target="_blank"
              rel="noreferrer"
            >
              Falar com um Especialista
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Sem cartão de crédito. Sem compromisso. Configure em 2 minutos.
        </p>
      </div>
    </section>
  );
}

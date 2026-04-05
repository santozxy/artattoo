"use client";

import { Button } from "@/components/ui/button";
import { LinearParticles } from "@/components/ui/linear-particles";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16">
      <LinearParticles
        quantity={60}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-6 overflow-hidden text-center md:gap-8">
        {/* Badge */}
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-center text-sm text-primary backdrop-blur-sm animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Sistema #1 para tatuadores no Brasil
        </div>

        {/* Main heading */}
        <h1 className="animate-fade-in-up font-(family-name:--font-unbounded) text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-7xl lg:text-[5.5rem]">
          <span className="block text-balance">Sua arte merece</span>
          <span className="relative inline-block">
            <span className="bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent font-(family-name:--font-irish-grover)">
              Artattoo
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full opacity-40"
              height="8"
              viewBox="0 0 300 8"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M1 5.5C60 2 120 7 150 4C180 1 240 6 299 3"
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto max-w-2xl animate-fade-in-up text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl [animation-delay:200ms]">
          O sistema completo de agendamento para tatuadores e estúdios. Gerencie
          orçamentos, clientes, agenda, financeiro e automações em uma única
          plataforma.
        </p>

        {/* CTAs */}
        <div className="flex animate-fade-in-up flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:400ms]">
          <Button
            asChild
            size="lg"
            className="group h-14 gap-2 rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/90 hover:shadow-primary/30"
          >
            <Link href="/register">
              Comece Grátis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Link href="#como-funciona">
            <Button
              variant="outline"
              size="lg"
              className="h-14 gap-2 rounded-xl border-border/60 px-8 text-base text-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5"
            >
              <Play className="h-4 w-4" />
              Veja como funciona
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid w-full max-w-4xl animate-fade-in-up grid-cols-3 gap-8 border-t border-border/30 pt-10 [animation-delay:600ms]">
          {[
            { value: "10+", label: "Tatuadores ativos" },
            { value: "1k+", label: "Agendamentos/mês" },
            { value: "98%", label: "Satisfação" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <p className="font-(family-name:--font-unbounded) text-2xl font-bold text-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:1s]">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground">Role para baixo</span>
          <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
            <div className="mx-auto h-2 w-1.5 animate-bounce rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

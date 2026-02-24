import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, CalendarCheck, FileText } from "lucide-react";
import Link from "next/link";
import React from "react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-1.5 text-sm font-medium border border-border"
          >
            Novo: Relatorios inteligentes com IA
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground text-balance leading-tight">
            Controle total dos seus alugueis em um so lugar
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed text-pretty">
            Gerencie imoveis, clientes e contratos com cobranca automatica. O
            Rentz usa IA para gerar relatorios e voce focar no que importa.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <Button size="lg" className="text-base px-8 h-12" asChild>
              <Link href="#comecar">
                Comece gratis
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 h-12 bg-transparent"
              asChild
            >
              <Link href="#como-funciona">Ver como funciona</Link>
            </Button>
          </div>

          {/* Stats bar */}
          <div className="mt-20 w-full grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-0 lg:divide-x divide-border bg-card border border-border rounded-xl p-6 lg:p-0">
            <StatItem
              icon={<Building2 className="w-5 h-5 text-primary" />}
              value="20+"
              label="Propriedades gerenciadas"
            />
            <StatItem
              icon={<FileText className="w-5 h-5 text-primary" />}
              value="98%"
              label="Contratos em dia"
            />
            <StatItem
              icon={<CalendarCheck className="w-5 h-5 text-primary" />}
              value="10x"
              label="Mais rapido que planilhas"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 lg:py-6">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-2xl lg:text-3xl font-bold text-foreground">
          {value}
        </span>
      </div>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section id="comecar" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 lg:px-16 lg:py-24 text-center">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary-foreground/5 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary-foreground/5 translate-x-1/3 translate-y-1/3" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground text-balance">
              Pronto para simplificar seus alugueis?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
              Junte-se a milhares de proprietarios que ja economizam tempo e
              dinheiro com o Rentz. Comece gratis, sem cartao de credito.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button
                size="lg"
                variant="secondary"
                className="text-base px-8 h-12 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                asChild
              >
                <Link href="#comecar">
                  Criar conta gratuita
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 h-12 border-primary-foreground/20 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 hover:text-primary-foreground"
                asChild
              >
                <Link href="#como-funciona">Agendar demonstracao</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PlanFeature {
  text: string;
  included: boolean;
}

const plans = [
  {
    name: "Trial",
    price: "Gratis",
    period: "por 10 dias",
    description: "Explore todas as funcionalidades do Rentz sem compromisso.",
    features: [
      { text: "Dashboard completo", included: true },
      { text: "Até 5 clientes", included: true },
      { text: "Até 3 imóveis", included: true },
      { text: "Contratos básicos", included: true },
      { text: "Cobrança automática", included: false },
      { text: "Relatórios com IA", included: false },
      { text: "Suporte prioritário", included: false },
    ] as PlanFeature[],
    highlighted: false,
    cta: "Começar grátis",
  },
  {
    name: "Profissional",
    price: "R$ 49,99",
    period: "/mes",
    description: "Acesso completo a tudo que o Rentz oferece, sem limites.",
    features: [
      { text: "Dashboard completo", included: true },
      { text: "Clientes ilimitados", included: true },
      { text: "Imóveis ilimitados", included: true },
      { text: "Contratos com cobrança automática", included: true },
      { text: "Relatórios inteligentes com IA", included: true },
      { text: "Notificações por e-mail e WhatsApp", included: true },
      { text: "Suporte prioritário", included: true },
    ] as PlanFeature[],
    highlighted: true,
    cta: "Assinar agora",
  },
];

export function Pricing() {
  return (
    <section id="precos" className="py-20 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Preços
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            Simples, transparente e acessível
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Teste grátis por 14 dias. Depois, um único plano com tudo incluso.
            Sem surpresas, sem taxas escondidas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col border-border",
                plan.highlighted &&
                  "border-primary shadow-lg shadow-primary/10 scale-[1.02]",
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="px-4 py-1">Recomendado</Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-sm">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {plan.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-start gap-2">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                      )}
                      <span
                        className={cn(
                          "text-sm",
                          feature.included
                            ? "text-muted-foreground"
                            : "text-muted-foreground/40",
                        )}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  asChild
                >
                  <Link href="/login">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

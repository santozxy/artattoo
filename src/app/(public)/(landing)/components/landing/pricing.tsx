import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckSquareIcon,
  Sparkles,
  X
} from "lucide-react";

interface PlanFeature {
  text: string;
  included: boolean;
  limit?: string;
}

interface Plan {
  name: string;
  price: string;
  originalPrice?: string;
  period: string;
  description: string;
  badge?: string;
  popular?: boolean;
  cta: string;
  features: PlanFeature[];
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "Grátis",
    period: "por 15 dias",
    description:
      "Ideal para conhecer a plataforma e testar todas as funcionalidades essenciais.",
    cta: "Começar agora",
    features: [
      { text: "Dashboard básico", included: true },
      { text: "Até 10 orçamentos", included: true, limit: "10/mês" },
      { text: "Até 15 agendamentos", included: true, limit: "15/mês" },
      { text: "Até 20 clientes", included: true, limit: "20" },
      { text: "Link público de orçamento", included: true },
      { text: "Análise de preço com IA", included: false },
      { text: "Controle de despesas", included: false },
      { text: "Relatórios com IA", included: false },
      { text: "Integração WhatsApp", included: false },
      { text: "Suporte prioritário", included: false },
    ],
  },
  {
    name: "Basic",
    price: "R$ 49,90",
    period: "/mês",
    description:
      "Para tatuadores que querem profissionalizar a gestão do dia a dia.",
    badge: "Popular",

    cta: "Assinar Basic",
    features: [
      { text: "Dashboard completo", included: true },
      { text: "Até 60 orçamentos", included: true, limit: "60/mês" },
      { text: "Até 60 agendamentos", included: true, limit: "60/mês" },
      { text: "Até 200 clientes", included: true, limit: "200" },
      { text: "Até 1 funcionário", included: true },
      { text: "Link público de orçamento", included: true },
      { text: "Controle de despesas", included: true },
      { text: "Relatórios básicos", included: true },
      { text: "Análise de preço com IA", included: false },
      { text: "Integração WhatsApp", included: false },
      { text: "Suporte prioritário", included: false },
    ],
  },
  {
    name: "Pro",
    popular: true,
    price: "R$ 79,90",
    originalPrice: "R$ 89,90",
    period: "/mês",
    description:
      "Para estúdios e tatuadores que querem o máximo de performance e automação.",
    badge: "Melhor Custo",
    cta: "Assinar Pro",
    features: [
      { text: "Dashboard completo + insights IA", included: true },
      { text: "Orçamentos ilimitados", included: true },
      { text: "Agendamentos ilimitados", included: true },
      { text: "Clientes ilimitados", included: true },
      { text: "Até 10 funcionários", included: true },
      { text: "Link público de orçamento", included: true },
      { text: "Análise de preço com IA ilimitada", included: true },
      { text: "Controle de despesas completo", included: true },
      { text: "Relatórios avançados com IA", included: true },
      {
        text: "Integração WhatsApp completa",
        included: true,
        limit: "Automações",
      },
      { text: "Suporte prioritário", included: true },
    ],
  },
];

export function Pricing() {
  return (
    <section id="planos" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">
            Planos
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Escolha o plano ideal para você
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Comece grátis e evolua conforme seu negócio cresce. Sem surpresas,
            sem taxas escondidas.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                plan.popular
                  ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-8">
                  <Badge
                    className={`px-3 py-1 text-xs font-semibold ${
                      plan.popular
                        ? "bg-primary text-primary-foreground border border-border hover:bg-primary/50"
                        : "bg-secondary text-secondary-foreground border border-border hover:bg-secondary/50"
                    }`}
                  >
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {plan.originalPrice}
                    </span>
                  )}
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              {/* CTA */}
              <Button
                className={`mb-8 w-full ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                size="lg"
              >
                {plan.name === "Pro" && <Sparkles className="mr-2 h-4 w-4" />}
                {plan.cta}
              </Button>

              {/* Features */}
              <div className="flex-1 space-y-3">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  O que está incluso
                </p>
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    {feature.included ? (
                      <CheckSquareIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" />
                    )}
                    <div className="flex flex-1 items-center justify-between gap-2">
                      <span
                        className={`text-sm ${
                          feature.included
                            ? "text-foreground"
                            : "text-muted-foreground/50"
                        }`}
                      >
                        {feature.text}
                      </span>
                      {feature.limit && feature.included && (
                        <Badge variant={"secondary"}>
                          {feature.limit}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

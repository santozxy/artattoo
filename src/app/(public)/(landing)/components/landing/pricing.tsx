import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { plans, plansFeatures } from "@/utils/subscription";
import { CheckSquareIcon, Sparkles, X } from "lucide-react";
import Link from "next/link";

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

const plansList: Plan[] = [
  {
    ...plans.trial,
    features: plansFeatures.trial,
  },
  {
    ...plans.basic,
    features: plansFeatures.basic,
  },
  {
    ...plans.pro,
    features: plansFeatures.pro,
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
          {plansList.map((plan, i) => (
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
                asChild
                className={`mb-8 w-full ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                size="lg"
              >
                <Link href={plan.name === "Starter" ? "/register" : "/login"}>
                  {plan.name === "Pro" && <Sparkles className="mr-2 h-4 w-4" />}
                  {plan.cta}
                </Link>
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
                        <Badge variant={"secondary"}>{feature.limit}</Badge>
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

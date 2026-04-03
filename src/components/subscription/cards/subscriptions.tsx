import { Badge } from "@/components/ui/badge";
import { getUser } from "@/domains/user/server";
import { getCurrentPlanLimits } from "@/domains/limits/server";
import { CheckSquareIcon, Sparkles } from "lucide-react";
import { buildSubscriptionPlans } from "./helpers";

export async function CardsSubscriptions() {
  const user = await getUser();

  const limits = user?.subscription?.limits
    ? user.subscription.limits
    : getCurrentPlanLimits(user?.subscription?.plan);

  const isProPlan = limits.ai && limits.whatsapp;
  const isBasicPlan =
    !isProPlan && user?.subscription.status === "active" && !user?.subscription.isTrial;

  const updateBasic =
    user?.subscription.status === "active" &&
    !isBasicPlan &&
    user.subscription.plan !== "Teste";

  const updatePro =
    user?.subscription.status === "active" &&
    !isProPlan &&
    user.subscription.plan !== "Teste";

  const activePro = user?.subscription.status === "active" && isProPlan;

  const activeBasic = user?.subscription.status === "active" && isBasicPlan;

  const plans = buildSubscriptionPlans({
    isTrial: Boolean(user?.subscription.isTrial),
    isSubscribed: Boolean(user?.subscription.isSubscribed),
    updateBasic,
    updatePro,
    activeBasic,
    activePro,
  });

  return (
    <div className="flex w-full flex-col">
      <div className="w-full flex flex-col pb-6 gap-3 text-center">
        <Sparkles className="h-12 w-12 text-primary mx-auto" />
        <h2 className="text-2xl font-bold">Desbloqueie Todos os Recursos</h2>
        <p className="text-muted-foreground">
          Assine agora para continuar aproveitando todos os recursos do
          Artattoo.
        </p>
      </div>
      <div
        className={`mt-2 grid w-full grid-cols-1 gap-6 md:grid-cols-2 ${
          user?.subscription.isTrial ? "xl:grid-cols-3" : ""
        }`}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all ${
              plan.popular
                ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/5"
                : "border-border bg-card"
            }`}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-8">
                <Badge
                  className={`px-3 py-1 text-xs font-semibold ${
                    plan.popular
                      ? "border border-border bg-primary text-primary-foreground hover:bg-primary/50"
                      : "border border-border bg-secondary text-secondary-foreground hover:bg-secondary/50"
                  }`}
                >
                  {plan.badge}
                </Badge>
              </div>
            )}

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

            <div className="mb-8">{plan.cta}</div>

            <div className="flex-1 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                O que está incluso
              </p>
              {plan.features.map((feature) => (
                <div key={feature.text} className="flex items-start gap-3">
                  <CheckSquareIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="flex flex-1 items-center justify-between gap-2">
                    <span className="text-sm text-foreground">
                      {feature.text}
                    </span>
                    {feature.limit && (
                      <Badge variant="secondary">{feature.limit}</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

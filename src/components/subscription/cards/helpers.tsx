import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../ui/button";
import { ButtonCheckout } from "../buttons/checkout";
import { ButtonUpdate } from "../buttons/update";

export interface PlanFeature {
  text: string;
  limit?: string;
}

export interface SubscriptionPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  popular?: boolean;
  cta: ReactNode;
  features: PlanFeature[];
}

export const trialPlanFeatures: PlanFeature[] = [
  { text: "Dashboard básico" },
  { text: "Até 100 clientes", limit: "100" },
  { text: "Até 50 serviços", limit: "50" },
  { text: "Até 100 reservas", limit: "100/mês" },
  { text: "Painel em tempo real de reservas" },
  { text: "Link de reserva para clientes" },
];

export const basicPlanFeatures: PlanFeature[] = [
  { text: "Dashboard básico" },
  { text: "Até 100 clientes", limit: "100" },
  { text: "Até 50 serviços", limit: "50" },
  { text: "Até 100 reservas", limit: "100/mês" },
  { text: "Até 1 funcionário", limit: "1" },
  { text: "Painel em tempo real de reservas" },
  { text: "Link de reserva para clientes" },
];

export const proPlanFeatures: PlanFeature[] = [
  { text: "Dashboard completo" },
  { text: "Até 300 clientes", limit: "300" },
  { text: "Até 100 serviços", limit: "100" },
  { text: "Até 300 reservas", limit: "300/mês" },
  { text: "Até 5 funcionários", limit: "5" },
  { text: "Painel em tempo real de reservas" },
  { text: "Link de reserva para clientes" },
  { text: "Relatórios com IA" },
];

interface BuildSubscriptionPlansParams {
  isTrial: boolean;
  isSubscribed: boolean;
  updateBasic: boolean;
  updatePro: boolean;
  activeBasic: boolean;
  activePro: boolean;
  password: string;
}

export function buildSubscriptionPlans({
  isTrial,
  isSubscribed,
  updateBasic,
  updatePro,
  activeBasic,
  activePro,
  password,
}: BuildSubscriptionPlansParams): SubscriptionPlan[] {
  const trialCta = (
    <Button
      className="w-full cursor-default bg-emerald-600 hover:bg-emerald-700"
      size="lg"
    >
      Assinatura ativa
    </Button>
  );

  const basicCta = (
    <>
      {updateBasic && (
        <ButtonUpdate
          priceId={process.env.STRIPE_BASIC_PRICE_ID!}
          password={password}
          size="lg"
          variant="secondary"
        />
      )}

      {activeBasic && (
        <Button
          className="w-full cursor-default bg-emerald-600 hover:bg-emerald-700"
          size="lg"
        >
          Assinatura ativa
        </Button>
      )}

      {!isSubscribed && (
        <ButtonCheckout
          priceId={process.env.STRIPE_BASIC_PRICE_ID!}
          className="w-full"
          variant="secondary"
          size="lg"
        >
          Assinar Basic
        </ButtonCheckout>
      )}
    </>
  );

  const proCta = (
    <>
      {updatePro && (
        <ButtonUpdate
          priceId={process.env.STRIPE_PROFESSIONAL_PRICE_ID!}
          password={password}
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Atualizar assinatura
        </ButtonUpdate>
      )}

      {activePro && (
        <Button
          className="w-full cursor-default bg-emerald-600 hover:bg-emerald-700"
          size="lg"
        >
          Assinatura ativa
        </Button>
      )}

      {!isSubscribed && (
        <ButtonCheckout
          priceId={process.env.STRIPE_PROFESSIONAL_PRICE_ID!}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          size="lg"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Assinar Pro
        </ButtonCheckout>
      )}
    </>
  );

  const trialPlan: SubscriptionPlan = {
    name: "Starter",
    price: "Grátis",
    period: "por 10 dias",
    description:
      "Ideal para conhecer a plataforma e testar as funcionalidades essenciais.",
    cta: trialCta,
    features: trialPlanFeatures,
  };

  const basicPlan: SubscriptionPlan = {
    name: "Basic",
    price: "R$ 39,90",
    period: "/mês",
    description:
      "Para profissionais autônomos que querem crescer com organização.",
    badge: "Popular",
    cta: basicCta,
    features: basicPlanFeatures,
  };

  const proPlan: SubscriptionPlan = {
    name: "Pro",
    price: "R$ 79,90",
    period: "/mês",
    description:
      "Para studios e profissionais que precisam de escala, IA e automação.",
    badge: "Melhor Custo",
    popular: true,
    cta: proCta,
    features: proPlanFeatures,
  };

  return [...(isTrial ? [trialPlan] : []), basicPlan, proPlan];
}

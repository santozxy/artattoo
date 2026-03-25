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
  originalPrice?: string;
  period: string;
  description: string;
  badge?: string;
  popular?: boolean;
  cta: ReactNode;
  features: PlanFeature[];
}

export const trialPlanFeatures: PlanFeature[] = [
  { text: "Dashboard básico" },
  { text: "Até 10 orçamentos", limit: "10/mês" },
  { text: "Até 15 agendamentos", limit: "15/mês" },
  { text: "Até 20 clientes", limit: "20" },
  { text: "Link público de orçamento" },
];

export const basicPlanFeatures: PlanFeature[] = [
  { text: "Dashboard completo" },
  { text: "Até 60 orçamentos", limit: "60/mês" },
  { text: "Até 60 agendamentos", limit: "60/mês" },
  { text: "Até 200 clientes", limit: "200" },
  { text: "Link público de orçamento" },
  { text: "Controle de despesas" },
  { text: "Relatórios básicos" },
  { text: "Suporte prioritário" },
];

export const proPlanFeatures: PlanFeature[] = [
  { text: "Dashboard completo + insights IA" },
  { text: "Orçamentos ilimitados" },
  { text: "Agendamentos ilimitados" },
  { text: "Clientes ilimitados" },
  { text: "Link público de orçamento" },
  { text: "Análise de preço com IA ilimitada" },
  { text: "Controle de despesas completo" },
  { text: "Relatórios avançados com IA" },
  { text: "Integração WhatsApp completa", limit: "Automações" },
  { text: "Suporte prioritário" },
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
    period: "por 15 dias",
    description:
      "Ideal para conhecer a plataforma e testar todas as funcionalidades essenciais.",
    cta: trialCta,
    features: trialPlanFeatures,
  };

  const basicPlan: SubscriptionPlan = {
    name: "Basic",
    price: "R$ 49,90",
    period: "/mês",
    description: "Para tatuadores que querem organizar a gestão do dia a dia.",
    badge: "Popular",
    cta: basicCta,
    features: basicPlanFeatures,
  };

  const proPlan: SubscriptionPlan = {
    name: "Pro",
    price: "R$ 79,90",
    originalPrice: "R$ 89,90",
    period: "/mês",
    description:
      "Para estúdios e tatuadores que querem o máximo de performance e automação.",
    badge: "Melhor Custo",
    popular: true,
    cta: proCta,
    features: proPlanFeatures,
  };

  return [...(isTrial ? [trialPlan] : []), basicPlan, proPlan];
}

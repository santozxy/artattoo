import {
    plans,
    plansFeatures,
} from "@/utils/subscription";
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

export const trialPlanFeatures: PlanFeature[] = plansFeatures.trial
  .filter((feature) => feature.included)
  .map((feature) => ({ text: feature.text, limit: feature.limit }));

export const basicPlanFeatures: PlanFeature[] = plansFeatures.basic
  .filter((feature) => feature.included)
  .map((feature) => ({ text: feature.text, limit: feature.limit }));

export const proPlanFeatures: PlanFeature[] = plansFeatures.pro
  .filter((feature) => feature.included)
  .map((feature) => ({ text: feature.text, limit: feature.limit }));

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
    name: plans.trial.name,
    price: plans.trial.price,
    period: plans.trial.period,
    description: plans.trial.description,
    cta: trialCta,
    features: trialPlanFeatures,
  };

  const basicPlan: SubscriptionPlan = {
    name: plans.basic.name,
    price: plans.basic.price,
    period: plans.basic.period,
    description: plans.basic.description,
    badge: plans.basic.badge,
    cta: basicCta,
    features: basicPlanFeatures,
  };

  const proPlan: SubscriptionPlan = {
    name: plans.pro.name,
    price: plans.pro.price,
    originalPrice: plans.pro.originalPrice,
    period: plans.pro.period,
    description: plans.pro.description,
    badge: plans.pro.badge,
    popular: plans.pro.popular,
    cta: proCta,
    features: proPlanFeatures,
  };

  return [...(isTrial ? [trialPlan] : []), basicPlan, proPlan];
}

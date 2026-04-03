import { subscriptionLimits } from "../../utils/subscription";
// -1 significa ilimitado
export const UNLIMITED = -1;

export interface UsageLimits {
  budgets: number;
  appointments: number;
  clients: number;
  ai: boolean;
  whatsapp: boolean;
  expenses: boolean;
}

export interface UsageStatus {
  budgets: { used: number; limit: number; isUnlimited: boolean };
  appointments: { used: number; limit: number; isUnlimited: boolean };
  clients: { used: number; limit: number; isUnlimited: boolean };
  ai: boolean;
  whatsapp: boolean;
  expenses: boolean;
}

export interface LimitValidation {
  allowed: boolean;
  message?: string;
  remaining?: number;
}

// Limites padrão por plano
export const PLAN_LIMITS = {
  trial: subscriptionLimits.trial,
  basic: subscriptionLimits.basic,
  pro: {
    ...subscriptionLimits.pro,
    budgets: UNLIMITED,
    appointments: UNLIMITED,
    clients: UNLIMITED,
  },
} as const;

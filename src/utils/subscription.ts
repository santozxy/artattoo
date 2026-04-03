export type PlanTier = "trial" | "basic" | "pro";

export interface MarketingFeature {
  text: string;
  included: boolean;
  limit?: string;
}

export interface PublicPlanConfig {
  name: string;
  price: string;
  originalPrice?: string;
  period: string;
  description: string;
  badge?: string;
  popular?: boolean;
  cta: string;
}

export const subscriptionLimits = {
  trial: {
    budgets: 60,
    appointments: 60,
    clients: 60,
    ai: false,
    whatsapp: false,
    expenses: true,
  },
  basic: {
    budgets: 60,
    appointments: 60,
    clients: 60,
    ai: false,
    whatsapp: false,
    expenses: true,
  },
  pro: {
    budgets: -1,
    appointments: -1,
    clients: -1,
    ai: true,
    whatsapp: true,
    expenses: true,
  },
} as const;

export const plans: Record<PlanTier, PublicPlanConfig> = {
  trial: {
    name: "Starter",
    price: "Grátis",
    period: "por 15 dias",
    description:
      "Ideal para conhecer a plataforma e testar todas as funcionalidades essenciais.",
    cta: "Começar agora",
  },
  basic: {
    name: "Basic",
    price: "R$ 49,90",
    period: "/mês",
    description: "Para tatuadores que querem organizar a gestão do dia a dia.",
    badge: "Popular",
    cta: "Assinar Basic",
  },
  pro: {
    name: "Pro",
    price: "R$ 89,90",
    originalPrice: "R$ 99,90",
    period: "/mês",
    description:
      "Para estúdios e tatuadores que querem o máximo de performance e automação.",
    badge: "Melhor Custo",
    popular: true,
    cta: "Assinar Pro",
  },
};

export const plansFeatures: Record<PlanTier, MarketingFeature[]> = {
  trial: [
    { text: "Dashboard básico", included: true },
    { text: "Até 60 orçamentos", included: true, limit: "60/mês" },
    { text: "Até 60 agendamentos", included: true, limit: "60/mês" },
    { text: "Até 60 clientes", included: true, limit: "60/mês" },
    { text: "Link público de orçamento", included: true },
    { text: "Controle de despesas", included: true },
    { text: "Suporte prioritário", included: true },
    { text: "Análise de preço com IA", included: false },
    { text: "Relatórios com IA", included: false },
    { text: "Integração WhatsApp", included: false },
  ],
  basic: [
    { text: "Dashboard completo", included: true },
    { text: "Até 60 orçamentos", included: true, limit: "60/mês" },
    { text: "Até 60 agendamentos", included: true, limit: "60/mês" },
    { text: "Até 60 clientes", included: true, limit: "60/mês" },
    { text: "Link público de orçamento", included: true },
    { text: "Controle de despesas", included: true },
    { text: "Relatórios básicos", included: true },
    { text: "Suporte prioritário", included: true },
    { text: "Análise de preço com IA", included: false },
    { text: "Integração WhatsApp", included: false },
  ],
  pro: [
    { text: "Dashboard completo + insights IA", included: true },
    { text: "Orçamentos ilimitados", included: true },
    { text: "Agendamentos ilimitados", included: true },
    { text: "Clientes ilimitados", included: true },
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
};

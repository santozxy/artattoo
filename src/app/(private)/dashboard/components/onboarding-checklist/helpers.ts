export const getOnboardingSteps = (onboardingStatus: {
  isProfileComplete: boolean;
  hasServices: boolean;
  isCatalogConfigured: boolean;
  hasFirstAppointment: boolean;
  totalCompleted: number;
  totalSteps: number;
}) => {
  return [
    {
      id: "profile",
      title: "Complete seu perfil",
      description:
        "Adicione sua foto, biografia e informações pessoais para que os clientes conheçam você",
      completed: onboardingStatus.isProfileComplete,
      href: "/profile",
      ctaText: "Completar",
    },
    {
      id: "services",
      title: "Adicione seus serviços",
      description:
        "Configure os serviços que você oferece para exibir aos clientes",
      completed: onboardingStatus.hasServices,
      href: "/profile",
      ctaText: "Adicionar",
    },
    {
      id: "catalog",
      title: "Configure seu catálogo",
      description:
        "Adicione fotos dos seus trabalhos para criar um portfólio atraente",
      completed: onboardingStatus.isCatalogConfigured,
      href: "/catalog",
      ctaText: "Configurar",
    },
    {
      id: "appointment",
      title: "Faça seu primeiro agendamento",
      description:
        "Crie um agendamento para começar a gerenciar suas sessões e atendimentos",
      completed: onboardingStatus.hasFirstAppointment,
      href: "/appointments",
      ctaText: "Criar agendamento",
    },
  ];
};

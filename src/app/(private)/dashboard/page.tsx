import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { UnlockProDashboard } from "@/components/unlock-pro/dashboard";
import { validateIsTrial } from "@/domains/subscription/server";
import { getUser } from "@/domains/user/server";
import { getOnboardingStatus } from "@/domains/dashboard/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { AnnualComparative } from "./components/annual-comparative";
import { MensalDistribution } from "./components/mensal-distribution";
import { Overview } from "./components/overview";
import { RecentAppointments } from "./components/recent-appointments";
import { OnboardingChecklist } from "./components/onboarding-checklist";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Painel de controle do usuário",
};

export default async function Dashboard() {
  const user = await getUser();

  if (!user) {
    redirect("/unauthorized");
  }

  await validateIsTrial(user);

  const isPro = user.subscription.isPro;
  const userId = user.id;

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  // Verificar status do onboarding
  const onboardingStatus = await getOnboardingStatus(user);

  const onboardingSteps = [
    {
      id: "profile",
      title: "Complete seu perfil",
      description: "Adicione sua foto, biografia e informações pessoais para que os clientes conheçam você",
      completed: onboardingStatus.isProfileComplete,
      href: "/profile",
      ctaText: "Completar",
    },
    {
      id: "services",
      title: "Adicione seus serviços",
      description: "Configure os serviços que você oferece para exibir aos clientes",
      completed: onboardingStatus.hasServices,
      href: "/profile",
      ctaText: "Adicionar",
    },
    {
      id: "catalog",
      title: "Configure seu catálogo",
      description: "Adicione fotos dos seus trabalhos para criar um portfólio atraente",
      completed: onboardingStatus.isCatalogConfigured,
      href: "/catalog",
      ctaText: "Configurar",
    },
    {
      id: "appointment",
      title: "Faça seu primeiro agendamento",
      description: "Crie um agendamento para começar a gerenciar suas sessões e atendimentos",
      completed: onboardingStatus.hasFirstAppointment,
      href: "/appointments",
      ctaText: "Criar agendamento",
    },
  ];

  const showOnboarding = onboardingStatus.totalCompleted < onboardingStatus.totalSteps;

  return (
    <>
      <p className="max-sm:hidden text-muted-foreground max-sm:text-center">
        Visualize, analise e compare os principais indicadores do seu estúdio
        para tomar as melhores decisões.
      </p>

      {showOnboarding && <OnboardingChecklist steps={onboardingSteps} />}

      {isPro && (
        <>
          <Overview userId={userId} isPro />
          <AnnualComparative userId={userId} createdAt={user.createdAt} />
          <RecentAppointments userId={userId} />
          <MensalDistribution userId={userId} />
        </>
      )}

      {!isPro && (
        <>
          <Overview userId={userId} isPro={false} />
          <RecentAppointments userId={userId} />
          <UnlockProDashboard />
        </>
      )}
    </>
  );
}

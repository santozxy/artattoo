import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { UnlockProDashboard } from "@/components/unlock-pro/dashboard";
import { validateIsTrial } from "@/domains/subscription/server";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { AnnualComparative } from "./components/annual-comparative";
import { MensalDistribution } from "./components/mensal-distribution";
import { OnboardingChecklist } from "./components/onboarding-checklist";
import { Overview } from "./components/overview";
import { RecentAppointments } from "./components/recent-appointments";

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

  return (
    <>
      <p className="max-sm:hidden text-muted-foreground max-sm:text-center">
        Visualize, analise e compare os principais indicadores para tomar as
        melhores decisões.
      </p>

      <OnboardingChecklist user={user} />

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

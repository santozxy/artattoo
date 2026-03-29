import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { validateIsTrial } from "@/domains/subscription/requests";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { AnnualComparative } from "./components/graphics/annual-comparative";
import { Overview } from "./components/overview";
import { isPro } from "@/utils/subscription";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Painel de controle do usuário",
};

export default async function Dashboard() {
  const user = await getUser();

  await validateIsTrial(user);

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <p className="max-sm:hidden text-muted-foreground max-sm:text-center">
        Visualize, analise e compare os principais indicadores do seu estúdio
        para tomar as melhores decisões.
      </p>
      <Overview userId={user.id} pro={isPro(user.subscription.plan)} />
      <AnnualComparative
        userId={user.id}
        createdAt={new Date(user.createdAt as unknown as Date)}
      />
    </>
  );
}

import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { ReportsModule } from "./components/report";

export const metadata: Metadata = {
  title: "Relatórios",
  description: "Visualize os relatórios gerados a partir dos seus dados",
};

export default async function Reports() {
  const user = await getUser();

  if (!user) {
    return null;
  }

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <ReportsModule
      userId={user.id}
      ownerName={user.name}
      studioName={user.studio.name}
      createdAt={user.createdAt}
      isPro={user.subscription.limits.ai}
    />
  );
}

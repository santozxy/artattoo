import { CardsSubscriptions } from "@/components/subscription/cards-subscriptions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relatórios",
  description: "Visualize os relatórios gerados a partir dos seus dados",
};

export default async function Reports() {
  const user = await getUser();

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <div className="flex flex-col gap-6 p-6">
        <h1 className="text-2xl font-bold">Meus Relatórios</h1>
        <p>Aqui você pode gerenciar seus relatórios cadastrados.</p>
      </div>
    </>
  );
}

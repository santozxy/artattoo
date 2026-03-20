import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meus agendamentos",
  description: "Gerencie seus agendamentos cadastrados",
};

export default async function appointments() {
  const user = await getUser();

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <div className="flex flex-col gap-6 p-6">
        <h1 className="text-2xl font-bold">Meus Agendamentos</h1>
        <p>Aqui você pode gerenciar seus agendamentos cadastrados.</p>
      </div>
    </>
  );
}

import { CardsSubscriptions } from "@/components/subscription/cards-subscriptions";
import { validateIsTrial } from "@/domains/subscription/requests";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";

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
      <div className="flex flex-col gap-6 p-6">
        <h1 className="text-2xl font-bold">Bem-vindo ao Painel de Controle</h1>
        <p>Aqui você pode gerenciar seus clientes, contratos e muito mais.</p>
      </div>
    </>
  );
}

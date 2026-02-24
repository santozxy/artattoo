import { Header } from "@/components/sidebar/header";
import { CardsSubscriptions } from "@/components/subscription/cards-subscriptions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fazer Upgrade",
  description: "Atualize seu plano para acessar mais recursos e benefícios",
};

export default async function Update() {
  const user = await getUser();
  if (!user) {
    return null;
  }
  return (
    <>
      <Header user={user} />
      <div className="flex flex-col gap-6 p-6">
        <CardsSubscriptions />
      </div>
    </>
  );
}

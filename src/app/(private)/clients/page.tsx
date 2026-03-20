import { SheetForm } from "@/components/form/containers/sheet-form";
import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Plus } from "lucide-react";
import { Metadata } from "next";
import { CreateClient } from "./components/form/create";
import { ListClients } from "./components/list";

export const metadata: Metadata = {
  title: "Clientes",
  description: "Gerencie seus clientes cadastrados",
};

export default async function Clients() {
  const user = await getUser();

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <div className="flex flex-col gap-6 p-6">
        <h1 className="text-2xl font-bold">Meus Clientes</h1>
        <p>Aqui você pode gerenciar seus clientes cadastrados.</p>

        <div className="block sm:hidden">
          <SheetForm
            title="Adicionar cliente"
            description="Adicione um novo cliente ao seu sistema."
            formComponent={CreateClient}
            formProps={{ userId: user.id }}
            customButton={
              <Plus
                size={20}
                className="z-50 fixed bottom-10 right-10 bg-primary rounded-full   w-14 h-14 p-3 "
              />
            }
          />
        </div>
        <div className="hidden sm:block">
          <SheetForm
            title="Adicionar cliente"
            description="Adicione um novo cliente ao seu sistema."
            formComponent={CreateClient}
            formProps={{ userId: user.id }}
          />
        </div>
        <ListClients userId={user.id} />
      </div>
    </>
  );
}

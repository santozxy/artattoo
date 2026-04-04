import { SheetForm } from "@/components/form/containers/sheet-form";
import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { CreateClient } from "./components/form/create";
import { ClientList } from "./components/list";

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
      <div className="flex justify-between items-center max-sm:gap-6">
        <p className=" text-muted-foreground max-sm:text-center">
          Gerencie e visualize seus clientes cadastrados.
        </p>
        <div className="block sm:hidden">
          <SheetForm
            title="Adicionar cliente"
            description="Adicione um novo cliente ao seu sistema."
            formComponent={CreateClient}
            formProps={{ studioId: user.studio.id }}
            customButton={<FloatingActionButton />}
          />
        </div>
        <div className="hidden sm:block">
          <SheetForm
            title="Adicionar cliente"
            description="Adicione um novo cliente ao seu sistema."
            formComponent={CreateClient}
            formProps={{ studioId: user.studio.id }}
          />
        </div>
      </div>
      <ClientList studioId={user.studio.id} />
    </>
  );
}

import { SheetForm } from "@/components/form/containers/sheet-form";
import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Plus } from "lucide-react";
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
      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center max-sm:gap-6">
          <p className="max-sm:hidden text-muted-foreground max-sm:text-center">
            Gerencie e visualize seus clientes cadastrados.
          </p>
          <p className="sm:hidden text-muted-foreground max-sm:text-center">
            Clientes Cadastrados
          </p>
          <div className="block sm:hidden">
            <SheetForm
              title="Adicionar cliente"
              description="Adicione um novo cliente ao seu sistema."
              formComponent={CreateClient}
              formProps={{ companyId: user.company.id }}
              customButton={
                <Plus
                  size={20}
                  className="z-50 fixed bottom-10 right-10 bg-primary rounded-full text-white  w-14 h-14 p-3 "
                />
              }
            />
          </div>
          <div className="hidden sm:block">
            <SheetForm
              title="Adicionar cliente"
              description="Adicione um novo cliente ao seu sistema."
              formComponent={CreateClient}
              formProps={{ companyId: user.company.id }}
            />
          </div>
        </div>
        <ClientList companyId={user.company.id} />
      </div>
    </>
  );
}

import { SheetForm } from "@/components/form/containers/sheet-form";
import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Plus } from "lucide-react";
import { Metadata } from "next";
import { AppointmentCreate } from "./components/form/create";
import { AppointmentsList } from "./components/list";

export const metadata: Metadata = {
  title: "Agendamentos",
  description: "Gerencie seus agendamentos cadastrados",
};

export default async function Appointments() {
  const user = await getUser();

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center max-sm:gap-6">
          <p className="max-sm:hidden text-muted-foreground max-sm:text-center">
            Organize, edite e conclua os agendamentos do estúdio.
          </p>
          <p className="sm:hidden text-muted-foreground max-sm:text-center">
            Agenda do estúdio
          </p>

          <div className="block sm:hidden">
            <SheetForm
              title="Adicionar agendamento"
              description="Cadastre um novo agendamento para o cliente."
              formComponent={AppointmentCreate}
              formProps={{ user }}
              customButton={
                <Plus
                  size={20}
                  className="z-50 fixed bottom-10 right-10 bg-primary rounded-full text-white w-14 h-14 p-3"
                />
              }
            />
          </div>

          <div className="hidden sm:block">
            <SheetForm
              title="Adicionar agendamento"
              description="Cadastre um novo agendamento para o cliente."
              formComponent={AppointmentCreate}
              formProps={{ user }}
              buttonText="Novo agendamento"
            />
          </div>
        </div>

        <AppointmentsList user={user} />
      </div>
    </>
  );
}

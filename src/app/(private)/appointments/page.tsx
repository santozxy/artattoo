import { SheetForm } from "@/components/form/containers/sheet-form";
import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { AppointmentCalendar } from "./components/calendar";
import { AppointmentCreate } from "./components/form/create";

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
            customButton={<FloatingActionButton />}
          />
        </div>
     
      </div>
      <AppointmentCalendar user={user} />
    </>
  );
}

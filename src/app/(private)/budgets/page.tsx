import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { BudgetList } from "./components/list";

export const metadata: Metadata = {
  title: "Orçamentos",
  description: "Gerencie seus orçamentos cadastrados",
};

export default async function Budgets() {
  const user = await getUser();

  if (!user?.subscription.isTrial && !user?.subscription.isSubscribed) {
    return <CardsSubscriptions />;
  }

  return (
    <>
      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center max-sm:gap-6">
          <p className="text-muted-foreground max-sm:text-center">
            Gerencie, edite e envie orçamentos para seus clientes.
          </p>
        </div>
        <BudgetList user={user} />
      </div>
    </>
  );
}

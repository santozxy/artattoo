import { SheetForm } from "@/components/form/containers/sheet-form";
// import { CardsSubscriptions } from "@/components/subscription/cards/subscriptions";
import { getUser } from "@/domains/user/server";
import { redirect } from "next/navigation";
import { CreateExpense } from "./components/form/create";
import { ExpensesList } from "./components/list";

export default async function Expenses() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  // if (
  //   !user?.subscription.isSubscribed ||
  //   !user.subscription.plan.includes("Pro")
  // ) {
  //   return (
  //     <div className="flex flex-col gap-6 p-6">
  //       <CardsSubscriptions />
  //     </div>
  //   );
  // }

  return (
    <>
      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center max-sm:gap-6">
          <p className="text-muted-foreground max-sm:text-center">
            Gerencie e visualize suas despesas cadastradas.
          </p>
          <SheetForm
            title="Adicionar despesa"
            description="Adicione uma nova despesa ao seu sistema."
            formComponent={CreateExpense}
            formProps={{ user: user }}
          />
        </div>
        <ExpensesList user={user} />
      </div>
    </>
  );
}

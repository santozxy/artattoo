import { SheetForm } from "@/components/form/containers/sheet-form";
import { UnlockProExpenses } from "@/components/unlock-pro/expenses";
import { getUser } from "@/domains/user/server";
import { redirect } from "next/navigation";
import { CreateExpense } from "./components/form/create";
import { ExpensesList } from "./components/list";

export default async function Expenses() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.subscription.limits.expenses) {
    return <UnlockProExpenses />;
  }

  return (
    <>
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
    </>
  );
}

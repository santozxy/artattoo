"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Expense } from "@/domains/expenses/types";
import { User } from "@/domains/user/types";
import { DeleteExpense } from "../form/delete";
import { UpdateExpense } from "../form/update";

interface ExpenseActionsProps {
  expense: Expense;
  user: User;
}

export function ExpenseActions({ expense, user }: ExpenseActionsProps) {
  return (
    <>
      <SheetForm
        title="Editar despesa"
        description="Atualize as informações da despesa."
        formComponent={UpdateExpense}
        formProps={{ user, expense }}
        isEdit
      />
      <DeleteExpense expense={expense} studioId={user.studio.id} />
    </>
  );
}

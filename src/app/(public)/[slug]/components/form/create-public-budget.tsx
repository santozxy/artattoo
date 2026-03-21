"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createPublicBudget } from "@/domains/budgets/actions";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { BudgetStep } from "../steps/budget";
import { ClientsStep } from "../steps/client";
import { ProfessionalStep } from "../steps/professional";

interface CreatePublicBudgetProps {
  user: User;
}

export function CreatePublicBudget({ user }: CreatePublicBudgetProps) {
  const { mutateAsync } = useServerAction({
    mutationFn: async (data: CreateBudgetForm) =>
      createPublicBudget(user.company, data),
  });

  const steps: Step[] = [
    {
      id: 1,
      name: "Escolher profissional",
    },
    { id: 2, name: "Informações do orçamento" },
    { id: 3, name: "Informações do Cliente" },
  ];

  return (
    <GlobalForm
      reset={false}
      steps={steps}
      onSubmit={mutateAsync}
      recaptcha
      buttonTitle="Solicitar orçamento"
    >
      <ProfessionalStep user={user} />
      <BudgetStep />
      <ClientsStep />
    </GlobalForm>
  );
}

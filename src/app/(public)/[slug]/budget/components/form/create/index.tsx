"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createPublicBudget } from "@/domains/budgets/actions";
import { CreateBudgetForm, PublicBudgetReceipt } from "@/domains/budgets/types";
import { UserBySlugStudio } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { useState } from "react";
import { BudgetStep } from "../components/steps/budget";
import { ClientsStep } from "../components/steps/client";
import { FinalizationStep } from "../components/steps/finalization";
import { BudgetReceipt } from "../../receipt";

interface CreatePublicBudgetProps {
  user: UserBySlugStudio;
}

export function CreatePublicBudget({ user }: CreatePublicBudgetProps) {
  const [receipt, setReceipt] = useState<PublicBudgetReceipt | null>(null);

  const { mutateAsync } = useServerAction<
    CreateBudgetForm,
    PublicBudgetReceipt
  >({
    mutationFn: async (data: CreateBudgetForm) =>
      createPublicBudget(user.studio, data),
    onSuccess: (response) => {
      if (response.data) {
        setReceipt(response.data);
      }
    },
  });

  const steps: Step[] = [
    { id: 1, name: "Informações do orçamento" },
    { id: 2, name: "Informações do Cliente" },
    { id: 3, name: "Finalização" },
  ];

  if (receipt) {
    return <BudgetReceipt receipt={receipt} slug={user.studio.slug} />;
  }

  return (
    <GlobalForm
      reset={true}
      steps={steps}
      onSubmit={mutateAsync}
      recaptcha
      buttonTitle="Finalizar orçamento"
    >
      <BudgetStep availableServices={user.services} />
      <ClientsStep />
      <FinalizationStep />
    </GlobalForm>
  );
}

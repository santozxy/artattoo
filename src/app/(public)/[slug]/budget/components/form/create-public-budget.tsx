"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createPublicBudget } from "@/domains/budgets/actions";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { uploadImage } from "@/domains/storage/actions";
import { UserBySlugStudio } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { BudgetStep } from "../steps/budget";
import { ClientsStep } from "../steps/client";

interface CreatePublicBudgetProps {
  user: UserBySlugStudio;
}

export function CreatePublicBudget({ user }: CreatePublicBudgetProps) {
  const { mutateAsync } = useServerAction({
    mutationFn: async (data: CreateBudgetForm) =>
      createPublicBudget(user.studio, data),
  });

  const steps: Step[] = [
    { id: 1, name: "Informações do orçamento" },
    { id: 2, name: "Informações do Cliente" },
  ];

  const onSubmit = async (data: CreateBudgetForm) => {
    const referenceImages: string[] = [];
    if (data.referenceImages) {
      for (const image of data.referenceImages) {
        const imageUrl = await uploadImage(image, `${user.studio.id}/budgets`);
        referenceImages.push(imageUrl);
      }
    }
    return await mutateAsync({ ...data, referenceImages });
  };

  return (
    <GlobalForm
      reset={false}
      steps={steps}
      onSubmit={onSubmit}
      recaptcha
      buttonTitle="Solicitar orçamento"
    >
      <BudgetStep availableServices={user.services} />
      <ClientsStep />
    </GlobalForm>
  );
}

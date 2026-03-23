"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createPublicBudget } from "@/domains/budgets/actions";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { uploadImage } from "@/domains/storage/actions";
import { UserBySlugCompany } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { BudgetStep } from "../steps/budget";
import { ClientsStep } from "../steps/client";
import { ProfessionalStep } from "../steps/professional";

interface CreatePublicBudgetProps {
  user: UserBySlugCompany;
}

export function CreatePublicBudget({ user }: CreatePublicBudgetProps) {
  const { mutateAsync } = useServerAction({
    mutationFn: async (data: CreateBudgetForm) =>
      createPublicBudget(user.company, data),
  });

  const owner = {
    id: user.id,
    name: user.name,
    imageUrl: user.imageUrl,
    bio: user.bio,
    services: user.services,
    catalog: {
      workImages: user.catalog?.workImages || [],
    },
  };

  const { data: professionals, isLoading } = useQuery({
    queryKey: [queryKeys.professionals.list(), user.company.id],
    queryFn: async () => getProfessionalsForSelect(user.company.id),
    select: (data) => {
      return [owner, ...data];
    },
  });

  const steps: Step[] = [
    {
      id: 1,
      name: "Escolher profissional",
    },
    { id: 2, name: "Informações do orçamento" },
    { id: 3, name: "Informações do Cliente" },
  ];

  const onSubmit = async (data: CreateBudgetForm) => {
    const referenceImages: string[] = [];
    if (data.referenceImages) {
      for (const image of data.referenceImages) {
        const imageUrl = await uploadImage(image, `${user.company.id}/budgets`);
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
      <ProfessionalStep professionals={professionals} isLoading={isLoading} />
      <BudgetStep professionals={professionals} />
      <ClientsStep />
    </GlobalForm>
  );
}

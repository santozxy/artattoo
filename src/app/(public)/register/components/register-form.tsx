"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createUser } from "@/domains/user/actions";
import { CreateUser } from "@/domains/user/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { Building, MapPinHouseIcon, User } from "lucide-react";
import { AddressForm } from "./steps/address";
import { CompanyForm } from "./steps/company";
import { UserForm } from "./steps/user";
import { redirect } from "next/navigation";

const steps: Step[] = [
  { id: 1, name: "Dados pessoais", icon: User },
  { id: 2, name: "Dados empresariais", icon: Building },
  { id: 3, name: "Endereço", icon: MapPinHouseIcon },
];

export function RegisterForm() {
  const { mutateAsync } = useServerAction<CreateUser>({
    mutationFn: async (data) => {
      await createUser(data);
      redirect("/login");
    },
  });

  return (
    <GlobalForm
      recaptcha
      steps={steps}
      onSubmit={mutateAsync}
    >
      <UserForm />
      <CompanyForm />
      <AddressForm />
    </GlobalForm>
  );
}

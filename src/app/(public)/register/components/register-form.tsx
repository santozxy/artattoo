"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createUser } from "@/domains/user/actions";
import { CreateUser } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { Building, MapPinHouseIcon, User } from "lucide-react";
import { redirect } from "next/navigation";
import { AddressForm } from "./steps/address";
import { StudioForm } from "./steps/studio";
import { UserForm } from "./steps/user";

const steps: Step[] = [
  { id: 1, name: "Dados pessoais", icon: User },
  { id: 2, name: "Dados do estúdio", icon: Building },
  { id: 3, name: "Endereço do estúdio", icon: MapPinHouseIcon },
];

export function RegisterForm() {
  const { mutateAsync } = useServerAction<CreateUser>({
    mutationFn: (data) => createUser(data),
    onSuccess: async () => redirect("/login"),
  });

  return (
    <GlobalForm recaptcha reset steps={steps} onSubmit={mutateAsync}>
      <UserForm />
      <StudioForm />
      <AddressForm />
    </GlobalForm>
  );
}

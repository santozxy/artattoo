"use client";

import { GlobalForm } from "@/components/form/containers/global-form";
import { Step } from "@/components/form/containers/step-progress-bar";
import { createUser } from "@/domains/user/actions";
import { CreateUser } from "@/domains/user/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { Building, Check, User } from "lucide-react";
import Link from "next/link";
import { AddressForm } from "./steps/address";
import { Confirmation } from "./steps/confirmation";
import { InformationsForm } from "./steps/informations";

const steps: Step[] = [
  { id: 1, name: "Informações", icon: User },
  { id: 2, name: "Endereço", icon: Building },
  { id: 3, name: "Finalizar", icon: Check },
];

export function RegisterForm() {
  const { mutateAsync } = useServerAction<CreateUser>({
    mutationFn: async (data) => createUser(data),
  });

  return (
    <>
      <GlobalForm reset={false} steps={steps} onSubmit={mutateAsync}>
        <InformationsForm />
        <AddressForm />
        <Confirmation />
      </GlobalForm>

      <div className="text-center text-sm">
        Já tem uma conta?{" "}
        <Link href="/login" className="underline underline-offset-4">
          Faça login
        </Link>
      </div>
    </>
  );
}

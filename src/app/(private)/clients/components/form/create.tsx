"use client";

import { StatusServer } from "@/api/types";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/domains/clients/actions";
import type { CreateClient } from "@/domains/clients/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useForm } from "react-hook-form";

interface CreateClientProps {
  companyId: string;
  onSuccess: () => void;
}

export function CreateClient({ companyId, onSuccess }: CreateClientProps) {
  const { control, handleSubmit, reset } = useForm<CreateClient>();

  const { mutateAsync, isPending } = useServerAction<CreateClient>({
    mutationFn: (data) => createClient(companyId, data),
    queryKeys: [queryKeys.clients.lists()],
  });

  const onSubmit = async (data: CreateClient) => {
    await mutateAsync(data, {
      onSuccess: (data) => {
        if (data.status === StatusServer.success) {
          onSuccess();
          reset();
        }
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <ControlledInput
        name="name"
        control={control}
        label="Nome"
        placeholder="Digite o nome do cliente"
        rules={{
          required: "O nome é obrigatório",
        }}
      />
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
        <ControlledInput
          name="phone"
          control={control}
          label="Telefone"
          placeholder="Digite o telefone do cliente"
          maskType="phoneMobile"
          rules={{
            required: "O telefone é obrigatório",
          }}
        />
        <ControlledInput
          name="birthday"
          control={control}
          label="Data de Nascimento"
          placeholder="Digite a data de nascimento"
          maskType="date"
        />
      </div>

      <ControlledInput
        name="email"
        control={control}
        label="Email"
        placeholder="Digite o email do cliente"
        rules={{
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Email inválido",
          },
        }}
      />
      <Button
        onClick={handleSubmit(onSubmit)}
        loading={isPending}
        className="self-end"
      >
        Salvar
      </Button>
    </div>
  );
}

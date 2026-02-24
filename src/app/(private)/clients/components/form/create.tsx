"use client";

import { StatusServer } from "@/api/types";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/domains/clients/actions";
import type { CreateClient } from "@/domains/clients/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { useForm } from "react-hook-form";

interface CreateClientProps {
  userId: string;
  onSuccess: () => void;
}

export function CreateClient({ userId, onSuccess }: CreateClientProps) {
  const { control, handleSubmit, reset } = useForm<CreateClient>();
  
  const { mutateAsync, isPending } = useServerAction<CreateClient>({
    mutationFn: (data) => createClient(userId, data),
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
          name="email"
          control={control}
          label="Email"
          placeholder="Digite o email do cliente"
          rules={{
            required: "O email é obrigatório",
          }}
        />
      </div>
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
        <ControlledInput
          name="cpf"
          control={control}
          label="CPF"
          placeholder="Digite o CPF do cliente"
          maskType="cpf"
          rules={{
            required: "O CPF é obrigatório",
          }}
        />
        <ControlledInput
          name="rg"
          control={control}
          label="RG"
          placeholder="Digite o RG do cliente"
          maskType="rg"
        />
      </div>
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

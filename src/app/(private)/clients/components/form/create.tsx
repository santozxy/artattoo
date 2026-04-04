"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/domains/clients/actions";
import type { CreateClient } from "@/domains/clients/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { regexPatterns } from "@/utils/regex";
import { useForm } from "react-hook-form";

interface CreateClientProps {
  studioId: string;
  onSuccess: () => void;
}

export function CreateClient({ studioId, onSuccess }: CreateClientProps) {
  const { control, handleSubmit, reset } = useForm<CreateClient>();

  const { mutateAsync, isPending } = useServerAction<CreateClient>({
    mutationFn: (data) => createClient(studioId, data),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.clients.lists()),
        refetchQuery(queryKeys.clients.paginatedList()),
      ]);
      onSuccess();
      reset();
    },
  });

  const onSubmit = async (data: CreateClient) => {
    await mutateAsync(data);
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
          placeholder="+55 86 99999-9999"
          maskType="phoneMobile"
          rules={{
            required: "O telefone é obrigatório",
            pattern: {
              value: regexPatterns.phoneMobile,
              message: "Telefone inválido. Use o formato +55 86 99999-9999",
            },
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

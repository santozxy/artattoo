"use client";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { updateClient } from "@/domains/clients/actions";
import { Client, UpdateClient } from "@/domains/clients/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { regexPatterns } from "@/utils/regex";
import { useForm } from "react-hook-form";

interface ClientUpdateProps {
  studioId: string;
  onSuccess: () => void;
  client: Client;
}

export function ClientUpdate({
  studioId,
  onSuccess,
  client,
}: ClientUpdateProps) {
  const {
    control,
    reset,
    handleSubmit,
    formState: { isDirty },
  } = useForm<UpdateClient>({
    defaultValues: {
      name: client.name,
      email: client.email,
      phone: client.phone,
      birthday: client.birthday,
    },
  });

  const { mutateAsync, isPending } = useServerAction<UpdateClient>({
    mutationFn: (data) => updateClient(studioId, client.id, data),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.clients.lists()),
        refetchQuery(queryKeys.clients.paginatedList()),
      ]);
      onSuccess();
      reset();
    },
  });

  const onSubmit = async (data: UpdateClient) => {
    await mutateAsync(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledInput
        control={control}
        name="name"
        placeholder="Digite o nome."
        label="Nome*"
        maxLength={60}
        rules={{
          required: "O nome é obrigatório",
        }}
      />
      <ControlledInput
        control={control}
        name="email"
        placeholder="Digite o email."
        label="Email"
        maxLength={80}
        rules={{
          required: "O email é obrigatório",
          pattern: {
            value: regexPatterns.email,
            message: "Email inválido",
          },
        }}
      />

      <ControlledInput
        control={control}
        name="birthday"
        maskType="date"
        label="Data de nascimento"
        placeholder="DD/MM/AAAA"
      />
      <ControlledInput
        control={control}
        name="phone"
        label="Telefone Whatsapp*"
        maskType="phoneMobile"
        placeholder="+55 86 99999-9999"
        rules={{
          required: "O telefone é obrigatório",
          pattern: {
            value: regexPatterns.phoneMobile,
            message: "Telefone inválido. Use o formato +55 86 99999-9999",
          },
        }}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isPending || !isDirty}
        loading={isPending}
        loadingTitle="Atualizando..."
      >
        Atualizar
      </Button>
    </form>
  );
}

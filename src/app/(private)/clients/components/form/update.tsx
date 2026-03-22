"use client";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { updateClient } from "@/domains/clients/actions";
import { Client, UpdateClient } from "@/domains/clients/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { useForm } from "react-hook-form";

interface ClientUpdateProps {
  companyId: string;
  onSuccess: () => void;
  client: Client;
}

export function ClientUpdate({
  companyId,
  onSuccess,
  client,
}: ClientUpdateProps) {
  const defaultValues = {
    name: client.name,
    email: client.email,
    phone: client.phone,
    birthday: client.birthday,
  };

  const { mutateAsync, isPending } = useServerAction<UpdateClient>({
    mutationFn: (data) => updateClient(companyId, client.id, data),
    onSuccess: async () => {
      await refetchQuery([queryKeys.clients.lists()]);
      onSuccess();
      reset();
    },
  });
  const {
    control,
    reset,
    handleSubmit,
    formState: { isDirty },
  } = useForm<UpdateClient>({
    defaultValues: defaultValues,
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
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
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
        placeholder="(99) 99999-9999"
        rules={{
          required: "O telefone é obrigatório",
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

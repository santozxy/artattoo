"use client";
import { StatusServer } from "@/api/types";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { changePassword } from "@/domains/user/actions";
import type { ChangePassword, User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { toast } from "@/lib/toast";
import { KeyIcon } from "lucide-react";
import { useForm } from "react-hook-form";

export function ChangePassword({ user }: { user: User }) {
  const { control, handleSubmit, reset } = useForm<ChangePassword>({
    mode: "all",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const { mutateAsync, isPending } = useServerAction<ChangePassword>({
    mutationFn: (data) =>
      changePassword(user.id, data.currentPassword, data.newPassword),
    onSuccess: (response) => {
      if (response.status === StatusServer.success) {
        toast.success("Senha alterada com sucesso!");
        reset();
      }
    }
  });

  const onSubmit = async (data: ChangePassword) => {
    await mutateAsync(data);
  };

  return (
    <Card className="w-full p-6 bg-transparent">
      <h2 className="font-semibold  flex items-center gap-2">
        <KeyIcon className="w-5 h-5 text-primary" />
        Alterar senha
      </h2>
      <div className="flex sm:flex-row flex-wrap flex-col gap-2">
        <ControlledInput
          control={control}
          name="currentPassword"
          label="Senha Atual"
          type="password"
          placeholder="Digite a senha atual"
          rules={{
            required: "A senha atual é obrigatória!",
          }}
        />
        <ControlledInput
          control={control}
          name="newPassword"
          label="Nova Senha"
          type="password"
          placeholder="Digite a nova senha"
          rules={{
            minLength: {
              value: 8,
              message: "A senha deve ter no mínimo 8 caracteres",
            },
            required: "A nova senha é obrigatória!",
          }}
        />
        <ControlledInput
          control={control}
          name="confirmNewPassword"
          label="Confirmar Nova Senha"
          type="password"
          placeholder="Confirmar nova senha"
          rules={{
            validate: (value, formValues) => {
              if (value !== formValues.newPassword) {
                return "As senhas não coincidem";
              }
              return true;
            },
            required: "A confirmação de senha é obrigatória!",
          }}
        />
      </div>
      <Button
        className="sm:w-64 w-full"
        onClick={handleSubmit(onSubmit)}
        disabled={isPending}
        loading={isPending}
      >
        Alterar Senha
      </Button>
    </Card>
  );
}

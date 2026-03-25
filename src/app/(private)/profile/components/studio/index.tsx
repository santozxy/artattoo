"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { updateStudio } from "@/domains/user/actions";
import { type UpdateStudioData, type User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { useForm } from "react-hook-form";

export function Studio({ user }: { user: User }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<UpdateStudioData>({
    defaultValues: {
      name: user.studio?.name || "",
      email: user.studio?.email || "",
      phone: user.studio?.phone || "",
      cnpj: user.studio?.cnpj || "",
      about: user.studio?.about || null,
      address: {
        ...user.studio?.address,
      },
    },
  });

  const { mutateAsync, isPending } = useServerAction<UpdateStudioData>({
    mutationFn: updateStudio,
  });

  const onSubmit = async (data: UpdateStudioData) => {
    await mutateAsync(data);
    reset(data);
  };

  return (
    <Card className="w-full border-border/70 shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle>Dados do estúdio</CardTitle>
        <CardDescription>
          Atualize as informações comerciais e de endereço exibidas no seu
          estúdio.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4 rounded-xl border border-border/70 p-4">
            <h3 className="text-base font-semibold">Informações comerciais</h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <ControlledInput
                control={control}
                name="name"
                label="Nome do estúdio"
                placeholder="Nome do estúdio"
                rules={{ required: "Nome do estúdio é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="email"
                label="Email corporativo"
                placeholder="email@estúdio.com"
                rules={{ required: "Email corporativo é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="phone"
                maskType="phoneMobile"
                label="Telefone comercial"
                placeholder="(00) 00000-0000"
                rules={{ required: "Telefone comercial é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="cnpj"
                label="CNPJ"
                maskType="cnpj"
                placeholder="00.000.000/0000-00"
              />
            </div>

            <ControlledTextarea
              control={control}
              name="about"
              label="Sobre o estúdio"
              placeholder="Descreva o estúdio, seus diferenciais e estilo de atendimento."
              limit={400}
            />
          </div>

          <div className="space-y-4 rounded-xl border border-border/70 p-4">
            <h3 className="text-base font-semibold">Endereço do estúdio</h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <ControlledInput
                control={control}
                name="address.zipCode"
                label="CEP"
                maskType="cep"
                placeholder="00.000-000"
                rules={{ required: "CEP é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="address.street"
                label="Rua"
                placeholder="Rua"
                rules={{ required: "Rua é obrigatória" }}
              />
              <ControlledInput
                control={control}
                name="address.number"
                label="Número"
                placeholder="Número"
                rules={{ required: "Número é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="address.neighborhood"
                label="Bairro"
                placeholder="Bairro"
                rules={{ required: "Bairro é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="address.city"
                label="Cidade"
                placeholder="Cidade"
                rules={{ required: "Cidade é obrigatória" }}
              />
              <ControlledInput
                control={control}
                name="address.state"
                label="Estado"
                placeholder="Estado"
                rules={{ required: "Estado é obrigatório" }}
              />
              <ControlledInput
                control={control}
                name="address.complement"
                label="Complemento"
                placeholder="Complemento (opcional)"
              />
            </div>
          </div>

          {isDirty && (
            <div className="flex justify-end gap-2 border-t border-border/70 pt-4">
              <Button variant="outline" type="button" onClick={() => reset()}>
                Cancelar
              </Button>
              <Button
                loading={isSubmitting || isPending}
                type="submit"
                disabled={isSubmitting || isPending}
              >
                {isSubmitting || isPending
                  ? "Salvando..."
                  : "Salvar alterações"}
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

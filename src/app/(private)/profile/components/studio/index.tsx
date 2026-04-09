"use client";

import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { updateStudio } from "@/domains/user/actions";
import { type UpdateStudioData, type User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { regexPatterns } from "@/utils/regex";
import { styles } from "@/utils/styles";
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
      slogan: user.studio?.slogan || null,
      styles: user.studio?.styles || [],
      address: {
        ...user.studio?.address,
      },
    },
    mode: "all",
  });

  const { mutateAsync, isPending } = useServerAction<UpdateStudioData>({
    mutationFn: updateStudio,
  });

  const onSubmit = async (data: UpdateStudioData) => {
    await mutateAsync(data);
    reset(data);
  };

  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
      <CardHeader className="flex flex-col gap-2">
        <h2 className="text-xl font-bold tracking-tight">Dados do estúdio</h2>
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
                placeholder="+55 86 99999-9999"
                rules={{
                  required: "Telefone comercial é obrigatório",
                  pattern: {
                    value: regexPatterns.phoneMobile,
                    message:
                      "Telefone inválido. Use o formato +55 86 99999-9999",
                  },
                }}
              />
              <ControlledInput
                control={control}
                name="cnpj"
                label="CNPJ"
                maskType="cnpj"
                placeholder="00.000.000/0000-00"
              />
            </div>

            <ControlledInput
              control={control}
              name="slogan"
              label="Slogan do estúdio"
              placeholder="Ex: Tinta com atitude e identidade"
              rules={{ required: "Slogan é obrigatório" }}
            />

            <ControlledCheckbox
              control={control}
              name="styles"
              label="Estilos que o estúdio aborda"
              description="Esses estilos aparecem no topo do catálogo público."
              options={styles}
              orientation="horizontal"
              rules={{
                validate: (value) =>
                  (Array.isArray(value) && value.length > 0) ||
                  "Selecione pelo menos um estilo",
              }}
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

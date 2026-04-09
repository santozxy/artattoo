"use client";

import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { updateUser } from "@/domains/user/actions";
import { type UpdateProfile, type User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { regexPatterns } from "@/utils/regex";
import { services } from "@/utils/services";
import { useForm } from "react-hook-form";

export function Profile({ user }: { user: User }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<UpdateProfile>({
    defaultValues: {
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      imageUrl: user.imageUrl || null,
      bio: user.bio || null,
      birthday: user.birthday || null,
      services: user.services || [],
      socialLinks: user.socialLinks || {
        instagram: null,
        facebook: null,
        tiktok: null,
        youtube: null,
        twitter: null,
      },
    },
  });

  const { mutateAsync, isPending } = useServerAction<UpdateProfile>({
    mutationFn: (data) => updateUser(data),
  });

  const onSubmit = async (data: UpdateProfile) => {
    await mutateAsync(data);
    reset(data);
  };

  return (
    <div className="w-full">
      <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
        <CardHeader className="flex flex-col gap-2">
          <h2 className="text-xl font-bold tracking-tight">Editar perfil</h2>
          <CardDescription>
            Atualize seus dados pessoais e de apresentação.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div className="h-fit rounded-xl border border-border/70 bg-muted/20 p-4">
                <ControlledImages
                  control={control}
                  name="imageUrl"
                  label="Foto de perfil"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Use uma imagem nítida para melhorar sua apresentação no perfil
                  público.
                </p>
              </div>

              <div className="space-y-4 rounded-xl border border-border/70 p-4">
                <div>
                  <h3 className="text-base font-semibold">Dados pessoais</h3>
                  <p className="text-sm text-muted-foreground">
                    Informações visíveis na conta e no atendimento.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ControlledInput
                    control={control}
                    name="name"
                    label="Nome completo"
                    placeholder="Seu nome completo"
                    rules={{ required: "Nome é obrigatório" }}
                  />

                  <ControlledInput
                    control={control}
                    readOnly
                    name="email"
                    label="Email (não editável)"
                    placeholder="Seu email"
                    className="cursor-not-allowed text-zinc-500"
                  />

                  <ControlledInput
                    control={control}
                    name="phone"
                    maskType="phoneMobile"
                    label="Telefone"
                    placeholder="+55 86 99999-9999"
                    rules={{
                      required: "Telefone é obrigatório",
                      pattern: {
                        value: regexPatterns.phoneMobile,
                        message:
                          "Telefone inválido. Use o formato +55 86 99999-9999",
                      },
                    }}
                  />

                  <ControlledInput
                    control={control}
                    name="birthday"
                    maskType="date"
                    label="Data de nascimento"
                    placeholder="00/00/0000"
                  />
                </div>

                <ControlledTextarea
                  control={control}
                  name="bio"
                  label="Fale sobre sua experiência e especialidades"
                  placeholder="Ex: Tatuador com 10 anos de experiência especializado em tatuagens realistas."
                  rules={{ required: "A bio é obrigatória" }}
                  limit={260}
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ControlledInput
                    control={control}
                    name="socialLinks.instagram"
                    label="Instagram"
                    placeholder="@seuusuario"
                  />
                  <ControlledInput
                    control={control}
                    name="socialLinks.facebook"
                    label="Facebook"
                    placeholder="URL do perfil"
                  />
                  <ControlledInput
                    control={control}
                    name="socialLinks.tiktok"
                    label="TikTok"
                    placeholder="@seuusuario"
                  />
                  <ControlledInput
                    control={control}
                    name="socialLinks.youtube"
                    label="YouTube"
                    placeholder="URL do canal"
                  />
                </div>

                <ControlledCheckbox
                  control={control}
                  name="services"
                  label="Serviços que deseja oferecer"
                  description="Selecione ao menos um serviço para exibição pública."
                  options={services}
                  orientation="horizontal"
                  rules={{
                    validate: (value) =>
                      (Array.isArray(value) && value.length > 0) ||
                      "Selecione pelo menos um serviço",
                  }}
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
    </div>
  );
}

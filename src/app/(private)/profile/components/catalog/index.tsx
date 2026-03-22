"use client";

import { CatalogPreview } from "@/components/catalog/preview";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { updateCatalog, uploadCatalogWorkImage } from "@/domains/user/actions";
import {
  type UpdateCatalogSettingsData,
  type User,
} from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { getStyleForCatalogColor } from "@/utils/calalog";
import { formatAddress } from "@/utils/location";
import { useQuery } from "@tanstack/react-query";
import { UsersIcon } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

export function CatalogSettings({ user }: { user: User }) {
  const { mutateAsync, isPending } = useServerAction<
    UpdateCatalogSettingsData,
    UpdateCatalogSettingsData
  >({
    mutationFn: updateCatalog,
    onSuccess: (data) => {
      reset(data.data);
    },
  });
  const { mutateAsync: uploadCatalogWorkImageAsync, isPending: isUploading } =
    useServerAction({
      mutationFn: uploadCatalogWorkImage,
      disableSuccessToast: true,
    });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<UpdateCatalogSettingsData>({
    defaultValues: {
      catalog: {
        workImages: user.catalog?.workImages || [],
        primaryColor: user.catalog?.primaryColor || "#B98A06",
      },
    },
  });

  const { data: professionals = [] } = useQuery({
    queryKey: [queryKeys.professionals.list(), user.company.id],
    queryFn: async () => getProfessionalsForSelect(user.company.id),
  });

  const workImagesPreview = useWatch({
    control,
    name: "catalog.workImages",
  });
  const primaryColorPreview = useWatch({
    control,
    name: "catalog.primaryColor",
  });
  
  const previewThemeStyle = getStyleForCatalogColor(primaryColorPreview);

  const onSubmit = async (data: UpdateCatalogSettingsData) => {
    const existingUrls = data.catalog.workImages.filter((image) =>
      image.startsWith("https:"),
    );
    const newBase64Images = data.catalog.workImages.filter((image) =>
      image.startsWith("data:"),
    );
    const uploadedUrls: string[] = [];
    for (const base64 of newBase64Images) {
      const response = await uploadCatalogWorkImageAsync(base64);
      if (response.data) {
        uploadedUrls.push(response.data);
      }
    }
    await mutateAsync({
      catalog: {
        workImages: [...existingUrls, ...uploadedUrls],
        primaryColor: data.catalog.primaryColor,
      },
    });
  };

  const previewProfessionals = [
    {
      id: user.id,
      name: user.name,
      bio: user.bio,
      imageUrl: user.imageUrl,
      services: user.services || [],
      catalog: {
        workImages: workImagesPreview || [],
      },
    },
    ...professionals
      .filter((professional) => professional.id !== user.id)
      .map((professional) => ({
        id: professional.id,
        name: professional.name,
        bio: professional.bio,
        imageUrl: professional.imageUrl,
        services: professional.services || [],
        catalog: {
          workImages: professional.catalog?.workImages || [],
        },
      })),
  ];

  return (
    <div className="space-y-6">
      <Card className="w-full border-border/70 shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle>Configurações do catálogo</CardTitle>
          <CardDescription>
            Personalize o catálogo público com as imagens dos seus trabalhos.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4 rounded-xl border border-border/70 p-4">
              <h3 className="text-base font-semibold">Seus trabalhos</h3>

              <ControlledImages
                control={control}
                name="catalog.workImages"
                label="Imagens do seu portfólio"
                placeholder="Adicione imagens dos seus trabalhos para aparecer no catálogo"
                multiple
                limit={12}
              />

              {user.role === "admin" && (
                <div className="grid gap-2 sm:max-w-xs">
                  <ControlledInput
                    control={control}
                    name="catalog.primaryColor"
                    type="color"
                    label="Cor primária do catálogo"
                    placeholder="#B98A06"
                    rules={{
                      validate: (value) => {
                        if (!value || typeof value !== "string") return true;
                        return (
                          /^#[0-9A-Fa-f]{6}$/.test(value) ||
                          "Selecione uma cor hexadecimal válida"
                        );
                      },
                    }}
                    className="h-11 w-full cursor-pointer p-1"
                  />
                  <p className="text-xs text-muted-foreground">
                    Esta cor será usada no destaque principal da página do seu
                    catálogo público.
                  </p>
                </div>
              )}
            </div>

            {isDirty && (
              <div className="flex justify-end gap-2 border-t border-border/70 pt-4">
                <Button variant="outline" type="button" onClick={() => reset()}>
                  Cancelar
                </Button>
                <Button
                  loading={isSubmitting || isPending || isUploading}
                  type="submit"
                  disabled={isSubmitting || isPending || isUploading}
                >
                  {isSubmitting || isPending || isUploading
                    ? "Salvando..."
                    : "Salvar configurações"}
                </Button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      <Card className="w-full border-border/70 shadow-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <UsersIcon className="size-4 text-primary" />
            <CardTitle>Preview da página de catálogo</CardTitle>
          </div>
          <CardDescription>
            Visualização da página pública {`/`}
            {user.company.slug}. As alterações do formulário refletem aqui antes
            de salvar.
          </CardDescription>
        </CardHeader>
        <CardContent style={previewThemeStyle}>
          <CatalogPreview
            previewMode
            slug={user.company.slug}
            companyName={user.company.name}
            companyPhone={user.company.phone || user.phone}
            address={formatAddress(user.company.address)}
            ownerName={user.name}
            ownerImageUrl={user.imageUrl}
            about={user.company.about || user.bio}
            services={user.services || []}
            professionals={previewProfessionals}
          />
        </CardContent>
      </Card>
    </div>
  );
}

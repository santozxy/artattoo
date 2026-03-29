"use client";

import { CatalogPreview } from "@/components/catalog/preview";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { updateCatalog } from "@/domains/catalog/actions";
import {
  CatalogSettingsForm,
  type CatalogSettings,
} from "@/domains/catalog/types";
import { getPromotions } from "@/domains/promotions/client";
import type { User } from "@/domains/user/types";
import { useList } from "@/hooks/use-list";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import {
  DEFAULT_CATALOG_THEME_MODE,
  getStyleForCatalogColor,
} from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import { UsersIcon } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

export function CatalogSettings({ user }: { user: User }) {
  const { mutateAsync, isPending } = useServerAction<
    CatalogSettingsForm,
    CatalogSettings
  >({
    mutationFn: updateCatalog,
    onSuccess: (data) => {
      reset(data.data);
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<CatalogSettingsForm>({
    defaultValues: {
      ...user.catalog,
      theme: user.catalog?.theme || DEFAULT_CATALOG_THEME_MODE,
    },
  });

  const workImagesPreview = useWatch({
    control,
    name: "workImages",
  });
  const primaryColorPreview = useWatch({
    control,
    name: "primaryColor",
  });

  const catalogThemePreview = useWatch({
    control,
    name: "theme",
  });

  const previewWorkImages = useMemo(
    () =>
      (workImagesPreview || []).map((image) =>
        typeof image === "string" ? image : URL.createObjectURL(image),
      ),
    [workImagesPreview],
  );

  useEffect(() => {
    return () => {
      (workImagesPreview || []).forEach((image, index) => {
        if (image instanceof File) {
          const previewUrl = previewWorkImages[index];
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
          }
        }
      });
    };
  }, [previewWorkImages, workImagesPreview]);

  const previewThemeStyle = getStyleForCatalogColor(
    primaryColorPreview,
    catalogThemePreview,
  );

  const catalogThemeOptions = useMemo(
    () => [
      { id: "light", name: "Claro" },
      { id: "dark", name: "Escuro" },
    ],
    [],
  );

  const { items: promotions } = useList({
    queryKey: [queryKeys.promotions.list({ studioId: user.studio.id })],
    queryFn: () => getPromotions(user.studio.id),
  });

  const previewPromotions = useMemo(() => {
    const now = new Date();
    return (promotions || []).filter(
      (promotion) =>
        promotion.active &&
        promotion.startsAt <= now &&
        promotion.endsAt >= now,
    );
  }, [promotions]);

  const onSubmit = async (data: CatalogSettingsForm) => {
    await mutateAsync(data);
  };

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
                name="workImages"
                label="Imagens do seu portfólio"
                placeholder="Adicione imagens dos seus trabalhos para aparecer no catálogo"
                multiple
                limit={12}
              />

              <div className="grid gap-2 sm:max-w-xs">
                <ControlledSelect
                  control={control}
                  name="theme"
                  label="Tema de exibição"
                  placeholder="Selecione o tema"
                  options={catalogThemeOptions}
                  rules={{
                    required: "Selecione um tema",
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Defina se o catálogo público deve ser exibido em tema claro ou
                  escuro.
                </p>
              </div>

              <div className="grid gap-2 sm:max-w-xs">
                <ControlledInput
                  control={control}
                  name="primaryColor"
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
                    : "Salvar configurações"}
                </Button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      <Card
        className="w-full border-border/70 shadow-sm"
        style={previewThemeStyle}
      >
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <UsersIcon className="size-4 text-primary" />
            <CardTitle>Preview da página de catálogo</CardTitle>
          </div>
          <CardDescription>
            Visualização da página pública {`/`}
            {user.studio.slug}. As alterações do formulário refletem aqui antes
            de salvar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CatalogPreview
            previewMode
            slug={user.studio.slug}
            studioName={user.studio.name}
            studioPhone={user.studio.phone || user.phone}
            address={formatAddress(user.studio.address)}
            ownerName={user.name}
            ownerImageUrl={user.imageUrl}
            about={user.studio.about || user.bio}
            services={user.services || []}
            workImages={previewWorkImages}
            promotions={previewPromotions}
          />
        </CardContent>
      </Card>
    </div>
  );
}

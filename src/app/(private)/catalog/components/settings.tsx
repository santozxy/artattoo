"use client";

import { CatalogPreview } from "@/components/catalog/preview";
import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledSwitch } from "@/components/form/controllers/controlled-switch";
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
import { getReviews } from "@/domains/reviews/client";
import type { User } from "@/domains/user/types";
import { useList } from "@/hooks/use-list";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import {
  DEFAULT_CATALOG_PRIMARY_COLOR,
  DEFAULT_CATALOG_THEME_MODE,
  getStyleForCatalogColor,
} from "@/utils/catalog";
import { catalogNamedColorOptions } from "@/utils/colors";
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
      primaryColor: (
        user.catalog?.primaryColor || DEFAULT_CATALOG_PRIMARY_COLOR
      ).toUpperCase(),
      theme: user.catalog?.theme || DEFAULT_CATALOG_THEME_MODE,
      showReviewsSection: user.catalog?.showReviewsSection ?? true,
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

  const showReviewsSectionPreview = useWatch({
    control,
    name: "showReviewsSection",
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

  const catalogColorOptions = useMemo(
    () =>
      catalogNamedColorOptions.map((color) => ({
        ...color,
        customItem: (
          <div className="flex w-full items-center gap-2">
            <span
              className="h-4 w-4 shrink-0 rounded-full border border-border/60"
              style={{ backgroundColor: color.id }}
            />
            <span className="truncate">{color.name}</span>
            <span className="ml-auto text-xs text-muted-foreground">
              {color.id}
            </span>
          </div>
        ),
      })),
    [],
  );

  const { items: promotions } = useList({
    queryKey: queryKeys.promotions.list({ studioId: user.studio.id }),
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

  const { items: reviews } = useList({
    queryKey: queryKeys.reviews.list({ studioId: user.studio.id }),
    queryFn: () => getReviews(user.studio.id),
  });

  const previewReviews = useMemo(() => (reviews || []).slice(0, 8), [reviews]);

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
                  className="w-full"
                  rules={{
                    required: "Selecione um tema",
                  }}
                />
              </div>

              <div className="grid gap-2 sm:max-w-xs">
                <ControlledCombobox
                  control={control}
                  name="primaryColor"
                  label="Cor primária do catálogo"
                  placeholder="Selecione uma cor"
                  searchPlaceholder="Busque por nome (ex: rosa choque, azul neon)"
                  noOptionsMessage="Nenhuma cor encontrada"
                  options={catalogColorOptions}
                  rules={{
                    required: "Selecione uma cor",
                  }}
                />
              </div>

              <ControlledSwitch
                control={control}
                name="showReviewsSection"
                label="Mostrar seção de avaliações no catálogo"
                description="Ative para exibir os depoimentos dos clientes no catálogo público."
              />
            </div>

            {isDirty && (
              <div className="flex justify-end gap-2">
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
            slogan={user.studio.slogan || null}
            styles={user.studio.styles || []}
            ownerName={user.name}
            ownerImageUrl={user.imageUrl}
            about={user.bio}
            services={user.services || []}
            workImages={previewWorkImages}
            promotions={previewPromotions}
            reviews={previewReviews}
            showReviewsSection={showReviewsSectionPreview}
          />
        </CardContent>
      </Card>
    </div>
  );
}
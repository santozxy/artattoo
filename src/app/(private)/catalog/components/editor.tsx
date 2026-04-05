"use client";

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
  DEFAULT_APPEARANCE,
  DEFAULT_CTA_SETTINGS,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  DEFAULT_SECTIONS,
  DEFAULT_SOCIAL_LINKS,
  type CatalogSettings,
  type CatalogSettingsForm,
} from "@/domains/catalog/types";
import type { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { EyeIcon, SaveIcon, Settings2Icon, ShareIcon } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AppearanceTab } from "./tabs/appearance";
import { ContentTab } from "./tabs/content";
import { SeoTab } from "./tabs/seo";

interface CatalogEditorProps {
  user: User;
  initialSettings: CatalogSettings;
}

export function CatalogEditor({ user, initialSettings }: CatalogEditorProps) {
  const { mutateAsync, isPending } = useServerAction<
    CatalogSettingsForm,
    CatalogSettings
  >({
    mutationFn: updateCatalog,
    onSuccess: (data) => {
      if (data.data) {
        reset({
          appearance: data.data.appearance,
          sections: data.data.sections,
          hero: data.data.hero,
          gallery: data.data.gallery,
          workImages: data.data.workImages,
          cta: data.data.cta,
          socialLinks: data.data.socialLinks,
          seoTitle: data.data.seoTitle,
          seoDescription: data.data.seoDescription,
        });
      }
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isDirty, isSubmitting },
  } = useForm<CatalogSettingsForm>({
    defaultValues: {
      appearance: initialSettings.appearance || DEFAULT_APPEARANCE,
      sections: initialSettings.sections || DEFAULT_SECTIONS,
      hero: initialSettings.hero || DEFAULT_HERO_SETTINGS,
      gallery: initialSettings.gallery || DEFAULT_GALLERY_SETTINGS,
      workImages: initialSettings.workImages || [],
      cta: initialSettings.cta || DEFAULT_CTA_SETTINGS,
      socialLinks: initialSettings.socialLinks || DEFAULT_SOCIAL_LINKS,
      seoTitle: initialSettings.seoTitle || null,
      seoDescription: initialSettings.seoDescription || null,
    },
  });

  const catalogUrl = `/${user.studio.slug}`;

  const onSubmit = async (data: CatalogSettingsForm) => {
    await mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl">Catálogo</CardTitle>
              <CardDescription>
                Personalize seu catálogo público com as opções essenciais
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={catalogUrl} target="_blank">
                  <EyeIcon className="mr-1.5 size-4" />
                  Visualizar
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}${catalogUrl}`
                  );
                }}
              >
                <ShareIcon className="mr-1.5 size-4" />
                Copiar link
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-2">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Settings2Icon className="size-4" />
                Aparência
              </CardTitle>
              <CardDescription>
                Tema, fonte, cor primária e arredondamento das bordas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AppearanceTab control={control} />
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Conteúdo</CardTitle>
              <CardDescription>
                Controle visibilidade, galeria e redes sociais
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContentTab control={control} watch={watch} setValue={setValue} />
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">SEO</CardTitle>
            <CardDescription>
              Configure título e descrição para mecanismos de busca
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SeoTab control={control} slug={user.studio.slug} />
          </CardContent>
        </Card>

        {isDirty && (
          <div className="fixed bottom-6 right-6 z-50">
            <Button
              type="submit"
              size="lg"
              loading={isSubmitting || isPending}
              disabled={isSubmitting || isPending}
              className="shadow-lg"
            >
              <SaveIcon className="mr-2 size-4" />
              {isSubmitting || isPending ? "Salvando..." : "Salvar catálogo"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

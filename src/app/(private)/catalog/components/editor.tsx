"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent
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
import { SaveIcon } from "lucide-react";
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


  const onSubmit = async (data: CatalogSettingsForm) => {
    await mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/70 shadow-sm">
          <CardContent className="space-y-6">
            <AppearanceTab control={control} />
            <ContentTab control={control} watch={watch} setValue={setValue} />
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

"use client";

import { LandingPage } from "@/app/(public)/[slug]/components/landing-page";
import { CatalogShell } from "@/app/(public)/[slug]/components/catalog-shell";
import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import type { Review } from "@/domains/reviews/types";
import type { User, UserBySlugStudio } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import { cn } from "@/lib/utils";
import { SaveIcon } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { AppearanceTab } from "./tabs/appearance";
import { ContentTab } from "./tabs/content";
import { SeoTab } from "./tabs/seo";

interface CatalogEditorProps {
  user: User;
  initialSettings: CatalogSettings;
  initialReviews: Review[];
  initialPromotions: CatalogPromotionPreview[];
}

export function CatalogEditor({
  user,
  initialSettings,
  initialReviews,
  initialPromotions,
}: CatalogEditorProps) {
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

  const values = useWatch({ control });

  const previewOwner = useMemo<UserBySlugStudio>(
    () => ({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: "",
      imageUrl: user.imageUrl,
      bio: user.bio,
      services: user.services,
      studio: {
        ...user.studio,
        phone: "",
        styles: user.studio.styles || [],
      },
      subscription: {
        isSubscribed: true,
        isTrial: true,
      },
    }),
    [user],
  );

  const previewHeroBackgroundUrl = useMemo<string | null>(() => {
    const heroBackground = values.hero?.backgroundImage;

    if (heroBackground instanceof File) {
      return URL.createObjectURL(heroBackground);
    }

    if (typeof heroBackground === "string") {
      return heroBackground;
    }

    return initialSettings.hero.backgroundImage;
  }, [initialSettings.hero.backgroundImage, values.hero?.backgroundImage]);

  useEffect(() => {
    return () => {
      if (previewHeroBackgroundUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewHeroBackgroundUrl);
      }
    };
  }, [previewHeroBackgroundUrl]);

  const previewSettings = useMemo<CatalogSettings>(() => {
    const previewImages = (values.workImages || [])
      .map((image) => (typeof image === "string" ? image : ""))
      .filter(Boolean);
    const appearance = values.appearance;
    const gallery = values.gallery;
    const socialLinks = values.socialLinks;
    const hero = values.hero;
    const watchedSections = values.sections;
    const normalizedSections = initialSettings.sections.map((section) => {
      const watchedSection = watchedSections?.find(
        (item) => item?.id === section.id,
      );
      return {
        ...section,
        enabled: watchedSection?.enabled ?? section.enabled,
        order: watchedSection?.order ?? section.order,
        customTitle: watchedSection?.customTitle ?? section.customTitle ?? null,
        customDescription:
          watchedSection?.customDescription ??
          section.customDescription ??
          null,
      };
    });

    return {
      ...initialSettings,
      appearance: {
        theme: appearance?.theme ?? initialSettings.appearance.theme,
        primaryColor:
          appearance?.primaryColor ?? initialSettings.appearance.primaryColor,
        fontStyle:
          appearance?.fontStyle ?? initialSettings.appearance.fontStyle,
        borderRadius:
          appearance?.borderRadius ?? initialSettings.appearance.borderRadius,
        showPoweredBy:
          appearance?.showPoweredBy ?? initialSettings.appearance.showPoweredBy,
        showParticles:
          appearance?.showParticles ?? initialSettings.appearance.showParticles,
      },
      sections: normalizedSections,
      hero: {
        ...initialSettings.hero,
        backgroundImage:
          previewHeroBackgroundUrl ?? initialSettings.hero.backgroundImage,
        overlayOpacity:
          typeof hero?.overlayOpacity === "number" &&
          Number.isFinite(hero.overlayOpacity)
            ? Math.min(Math.max(hero.overlayOpacity, 0), 100)
            : initialSettings.hero.overlayOpacity,
      },
      gallery: {
        layout: gallery?.layout ?? initialSettings.gallery.layout,
        columns: gallery?.columns ?? initialSettings.gallery.columns,
        showCaptions:
          gallery?.showCaptions ?? initialSettings.gallery.showCaptions,
      },
      workImages: previewImages,
      cta: initialSettings.cta,
      socialLinks: {
        instagram:
          socialLinks?.instagram ?? initialSettings.socialLinks.instagram,
        facebook: socialLinks?.facebook ?? initialSettings.socialLinks.facebook,
        tiktok: socialLinks?.tiktok ?? initialSettings.socialLinks.tiktok,
        youtube: socialLinks?.youtube ?? initialSettings.socialLinks.youtube,
        twitter: socialLinks?.twitter ?? initialSettings.socialLinks.twitter,
      },
      seoTitle: values.seoTitle || null,
      seoDescription: values.seoDescription || null,
    };
  }, [initialSettings, previewHeroBackgroundUrl, values]);

  const previewThemeStyle = useMemo(
    () =>
      getStyleForCatalogColor(
        previewSettings.appearance.primaryColor,
        previewSettings.appearance.theme,
      ),
    [previewSettings.appearance.primaryColor, previewSettings.appearance.theme],
  );

  const previewAppearanceClassName = useMemo(() => {
    const fontClass =
      previewSettings.appearance.fontStyle === "classic"
        ? "font-serif"
        : previewSettings.appearance.fontStyle === "bold"
          ? "font-(family-name:--font-unbounded)"
          : "font-sans";

    const radiusClass =
      previewSettings.appearance.borderRadius === "none"
        ? "[--radius:0rem]"
        : previewSettings.appearance.borderRadius === "small"
          ? "[--radius:0.45rem]"
          : previewSettings.appearance.borderRadius === "medium"
            ? "[--radius:0.65rem]"
            : "[--radius:1rem]";

    return cn(fontClass, radiusClass);
  }, [
    previewSettings.appearance.borderRadius,
    previewSettings.appearance.fontStyle,
  ]);

  const onSubmit = async (data: CatalogSettingsForm) => {
    await mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/70 shadow-sm">
          <CardContent className="space-y-6">
            <AppearanceTab control={control} watch={watch} setValue={setValue} />
            <ContentTab control={control} />
            <SeoTab
              control={control}
              slug={user.studio.slug}
              studioName={user.studio.name}
            />
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Preview do catálogo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-xl border border-border/70">
              <CatalogShell
                embedded
                style={previewThemeStyle}
                className={previewAppearanceClassName}
                showParticles={previewSettings.appearance.showParticles}
              >
                <LandingPage
                  owner={previewOwner}
                  settings={previewSettings}
                  promotions={initialPromotions}
                  reviews={initialReviews}
                  address={formatAddress(previewOwner.studio.address)}
                />
              </CatalogShell>
            </div>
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

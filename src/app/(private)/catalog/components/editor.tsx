"use client";

import { CatalogShell } from "@/app/(public)/[slug]/components/catalog-shell";
import { LandingPage } from "@/app/(public)/[slug]/components/landing-page";
import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { updateCatalog } from "@/domains/catalog/actions";
import {
  type CatalogSettings,
  type CatalogSettingsForm,
} from "@/domains/catalog/types";
import type { Review } from "@/domains/reviews/types";
import type { User, UserBySlugStudio } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { cn } from "@/lib/utils";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  getStyleForCatalogColor,
} from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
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
  isPro: boolean;
}

export function CatalogEditor({
  user,
  initialSettings,
  initialReviews,
  initialPromotions,
  isPro,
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
          hero: data.data.hero,
          gallery: data.data.gallery,
          workImages: data.data.workImages,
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
    setValue,
    formState: { isDirty, isSubmitting },
  } = useForm<CatalogSettingsForm>({
    defaultValues: {
      appearance: initialSettings.appearance || DEFAULT_APPEARANCE,
      hero: initialSettings.hero || DEFAULT_HERO_SETTINGS,
      gallery: initialSettings.gallery || DEFAULT_GALLERY_SETTINGS,
      workImages: initialSettings.workImages || [],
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
      socialLinks: user.socialLinks,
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

    // Se o campo foi removido, retorna null (sem imagem)
    if (!heroBackground) {
      return null;
    }

    if (heroBackground instanceof File) {
      return URL.createObjectURL(heroBackground);
    }

    if (typeof heroBackground === "string") {
      return heroBackground;
    }

    return null;
  }, [values.hero?.backgroundImage]);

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
    const hero = values.hero;
    const proEnabled = Boolean(isPro);

    return {
      ...initialSettings,
      appearance: {
        theme: appearance?.theme ?? initialSettings.appearance.theme,
        primaryColor:
          appearance?.primaryColor ?? initialSettings.appearance.primaryColor,
        fontStyle: proEnabled
          ? (appearance?.fontStyle ?? initialSettings.appearance.fontStyle)
          : initialSettings.appearance.fontStyle,
        borderRadius: proEnabled
          ? (appearance?.borderRadius ??
            initialSettings.appearance.borderRadius)
          : initialSettings.appearance.borderRadius,
        showParticles:
          appearance?.showParticles ?? initialSettings.appearance.showParticles,
        showGallery:
          appearance?.showGallery ?? initialSettings.appearance.showGallery,
        showReviews:
          appearance?.showReviews ?? initialSettings.appearance.showReviews,
      },
      hero: {
        ...initialSettings.hero,
        backgroundImage: proEnabled
          ? (previewHeroBackgroundUrl ?? initialSettings.hero.backgroundImage)
          : initialSettings.hero.backgroundImage,
        overlayOpacity:
          proEnabled &&
          typeof hero?.overlayOpacity === "number" &&
          Number.isFinite(hero.overlayOpacity)
            ? Math.min(Math.max(hero.overlayOpacity, 0), 100)
            : initialSettings.hero.overlayOpacity,
        badgeText:
          proEnabled && typeof hero?.badgeText === "string"
            ? hero.badgeText
            : initialSettings.hero.badgeText,
        ctaText:
          proEnabled && typeof hero?.ctaText === "string"
            ? hero.ctaText
            : initialSettings.hero.ctaText,
        ctaSecondaryText:
          proEnabled && typeof hero?.ctaSecondaryText === "string"
            ? hero.ctaSecondaryText
            : initialSettings.hero.ctaSecondaryText,
      },
      gallery: {
        layout: gallery?.layout ?? initialSettings.gallery.layout,
        columns: gallery?.columns ?? initialSettings.gallery.columns,
        showCaptions:
          gallery?.showCaptions ?? initialSettings.gallery.showCaptions,
      },
      workImages: previewImages,
      seoTitle: proEnabled ? values.seoTitle || null : initialSettings.seoTitle,
      seoDescription: proEnabled
        ? values.seoDescription || null
        : initialSettings.seoDescription,
    };
  }, [initialSettings, isPro, previewHeroBackgroundUrl, values]);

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
    <div className="space-y-6 relative">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/70 shadow-sm">
          <CardContent className="space-y-6">
            <AppearanceTab
              control={control}
              setValue={setValue}
              isPro={isPro}
            />
            <ContentTab control={control} isPro={isPro} />
            <SeoTab
              control={control}
              slug={user.studio.slug}
              studioName={user.studio.name}
              isPro={isPro}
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
                particleColor={previewSettings.appearance.primaryColor}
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
          <div className="sticky bottom-0 left-0 z-50 w-full flex justify-center items-center pb-6 pt-4 bg-linear-to-t from-background/95 via-background/80 to-transparent">
            <div
              className="flex gap-4 w-full max-w-md px-4 sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl sm:justify-center
              flex-col-reverse sm:flex-row"
            >
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => reset()}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                size="lg"
                loading={isSubmitting || isPending}
                disabled={isSubmitting || isPending}
              >
                <SaveIcon className="mr-2 size-4" />
                {isSubmitting || isPending ? "Salvando..." : "Salvar catálogo"}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import { getCatalogSettingsBySlug } from "@/domains/catalog/server";
import { getActivePromotionsByStudioId } from "@/domains/promotions/server";
import type { Promotion } from "@/domains/promotions/types";
import { getReviewsByStudioId } from "@/domains/reviews/server";
import { getUserBySlugStudio } from "@/domains/user/server";
import {
  getDefaultCatalogSettings,
  getStyleForCatalogColor,
} from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogShell } from "./components/catalog-shell";
import { LandingPage } from "./components/landing-page";

function mapPromotionToPreview(promotion: Promotion): CatalogPromotionPreview {
  return {
    id: promotion.id,
    title: promotion.title,
    description: promotion.description,
    imageUrl: promotion.imageUrl,
    promotionalPrice: promotion.promotionalPrice,
    originalPrice: promotion.originalPrice,
    startsAt: promotion.startsAt,
    endsAt: promotion.endsAt,
  };
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const owner = await getUserBySlugStudio(slug);
  const catalogSettings = await getCatalogSettingsBySlug(slug);

  if (!owner) {
    return {
      title: "Não encontrado",
    };
  }

  return {
    title: catalogSettings?.seoTitle || `${owner.studio.name} - Tatuador`,
    description:
      catalogSettings?.seoDescription ||
      owner.studio.slogan ||
      `Conheça os trabalhos de ${owner.name} e solicite um orçamento.`,
    openGraph: {
      images: owner.imageUrl
        ? {
            url: owner.imageUrl,
            width: 1200,
            height: 630,
          }
        : catalogSettings?.hero.backgroundImage
          ? {
              url: catalogSettings?.hero.backgroundImage,
              width: 1200,
              height: 630,
            }
          : {
              url: "https://artattoo.pro/og.png",
              width: 1200,
              height: 630,
            },
      title: catalogSettings?.seoTitle || owner.studio.name,
      description:
        catalogSettings?.seoDescription ||
        owner.studio.slogan ||
        `Conheça os trabalhos de ${owner.name}`,
      type: "website",
    },
  };
}

export default async function CatalogPage({ params }: PageProps) {
  const { slug } = await params;
  const owner = await getUserBySlugStudio(slug);

  if (!owner) {
    return notFound();
  }

  const [catalogSettings, promotions, reviews] = await Promise.all([
    getCatalogSettingsBySlug(slug),
    getActivePromotionsByStudioId(owner.id),
    getReviewsByStudioId(owner.id),
  ]);

  const settings = catalogSettings || getDefaultCatalogSettings();

  const catalogThemeStyle = getStyleForCatalogColor(
    settings.appearance.primaryColor,
    settings.appearance.theme,
  );

  return (
    <CatalogShell
      style={catalogThemeStyle}
      showParticles={settings.appearance.showParticles}
      particleColor={settings.appearance.primaryColor}
    >
      <LandingPage
        owner={owner}
        settings={settings}
        promotions={promotions.map(mapPromotionToPreview)}
        reviews={reviews.slice(0, 8)}
        address={formatAddress(owner.studio.address)}
      />
    </CatalogShell>
  );
}

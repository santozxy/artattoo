import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import {
  getCatalogSettingsBySlug,
  getDefaultCatalogSettings,
} from "@/domains/catalog/server";
import { getActivePromotionsByStudioId } from "@/domains/promotions/server";
import type { Promotion } from "@/domains/promotions/types";
import { getReviewsByStudioId } from "@/domains/reviews/server";
import { getUserBySlugStudio } from "@/domains/user/server";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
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

  const settings =
    catalogSettings || getDefaultCatalogSettings(owner.id, owner.studio.id);

  const catalogThemeStyle = getStyleForCatalogColor(
    settings.appearance.primaryColor,
    settings.appearance.theme
  );

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-background"
      style={catalogThemeStyle}
    >
      {/* Background Elements */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="relative">
        <LandingPage
          owner={owner}
          settings={settings}
          promotions={promotions.map(mapPromotionToPreview)}
          reviews={reviews.slice(0, 8)}
          address={formatAddress(owner.studio.address)}
        />
      </div>
    </main>
  );
}

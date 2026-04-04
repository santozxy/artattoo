import { CatalogPreview } from "@/components/catalog/preview";
import { getActivePromotionsByStudioId } from "@/domains/promotions/server";
import { getReviewsByStudioId } from "@/domains/reviews/server";
import { getUserBySlugStudio } from "@/domains/user/server";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import { notFound } from "next/navigation";

export default async function Catalog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const owner = await getUserBySlugStudio(slug);

  if (!owner) {
    return notFound();
  }

  const promotions = await getActivePromotionsByStudioId(owner.id);
  const reviews = await getReviewsByStudioId(owner.id);

  const catalogThemeStyle = getStyleForCatalogColor(
    owner.catalog?.primaryColor,
    owner.catalog?.theme,
  );

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-background px-4 py-8 sm:py-10"
      style={catalogThemeStyle}
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-28 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-size-[34px_34px] opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-18deg,#00000022_0,#00000022_1px,transparent_1px,transparent_20px)] opacity-[0.04]" />

      <div className="relative mx-auto w-full max-w-6xl">
        <CatalogPreview
          slug={owner.studio.slug}
          studioName={owner.studio.name}
          studioPhone={owner.studio.phone || owner.phone}
          address={formatAddress(owner.studio.address)}
          slogan={owner.studio.slogan || null}
          styles={owner.studio.styles || []}
          ownerName={owner.name}
          ownerImageUrl={owner.imageUrl}
          about={owner.bio}
          services={owner.services || []}
          workImages={owner.catalog?.workImages || []}
          promotions={promotions}
          reviews={reviews.slice(0, 8)}
          showReviewsSection={owner.catalog?.showReviewsSection ?? true}
        />
      </div>
    </main>
  );
}

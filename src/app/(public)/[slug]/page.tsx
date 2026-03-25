import { CatalogPreview } from "@/components/catalog/preview";
import { getStyleForCatalogColor } from "@/domains/catalog/utils";
import { getUserBySlugStudio } from "@/domains/user/server";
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

  const catalogThemeStyle = getStyleForCatalogColor(owner.catalog?.primaryColor);

  return (
    <main
      className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background px-4 py-8"
      style={catalogThemeStyle}
    >
      <div className="mx-auto w-full max-w-6xl">
        <CatalogPreview
          slug={owner.studio.slug}
          studioName={owner.studio.name}
          studioPhone={owner.studio.phone || owner.phone}
          address={formatAddress(owner.studio.address)}
          ownerName={owner.name}
          ownerImageUrl={owner.imageUrl}
          about={owner.studio.about || owner.bio}
          services={owner.services || []}
          workImages={owner.catalog?.workImages || []}
        />
      </div>
    </main>
  );
}

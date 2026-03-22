import { CatalogPreview } from "@/components/catalog/preview";
import { getActiveProfessionalsByCompanyId } from "@/domains/professionals/server";
import { getUserBySlugCompany } from "@/domains/user/server";
import { formatAddress } from "@/utils/location";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

export default async function Catalog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const owner = await getUserBySlugCompany(slug);

  if (!owner) {
    return notFound();
  }

  const professionals = await getActiveProfessionalsByCompanyId(
    owner.company.id,
  );
  const colorFromCatalog = owner.catalog?.primaryColor;
  const primaryColor =
    colorFromCatalog && /^#[0-9A-Fa-f]{6}$/.test(colorFromCatalog)
      ? colorFromCatalog
      : "#B98A06";
  const catalogThemeStyle = {
    "--primary": primaryColor,
    "--ring": primaryColor,
  } as CSSProperties;

  const catalogProfessionals = [
    {
      id: owner.id,
      name: owner.name,
      imageUrl: owner.imageUrl,
      bio: owner.bio,
      services: owner.services || [],
      catalog: {
        workImages: owner.catalog?.workImages || [],
      },
    },
    ...professionals.filter((professional) => professional.id !== owner.id),
  ];

  return (
    <main
      className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background px-4 py-8"
      style={catalogThemeStyle}
    >
      <div className="mx-auto w-full max-w-6xl">
        <CatalogPreview
          slug={owner.company.slug}
          companyName={owner.company.name}
          companyPhone={owner.company.phone || owner.phone}
          address={formatAddress(owner.company.address)}
          ownerName={owner.name}
          ownerImageUrl={owner.imageUrl}
          about={owner.company.about || owner.bio}
          services={owner.services || []}
          professionals={catalogProfessionals}
        />
      </div>
    </main>
  );
}

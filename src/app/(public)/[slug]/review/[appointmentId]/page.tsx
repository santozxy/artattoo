import { Header } from "@/components/catalog/header";
import PoweredBy from "@/components/ui/powered-by";
import {
  getCatalogSettingsBySlug,
  getDefaultCatalogSettings,
} from "@/domains/catalog/server";
import { getUserBySlugStudio } from "@/domains/user/server";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { buildReviewCookieName } from "@/utils/reviews";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { PublicReviewForm } from "../components/form";

interface PublicReviewByIdPageProps {
  params: Promise<{ slug: string; appointmentId: string }>;
}

export default async function PublicReviewById({
  params,
}: PublicReviewByIdPageProps) {
  const { slug, appointmentId } = await params;

  const user = await getUserBySlugStudio(slug);

  if (!user) {
    return notFound();
  }

  const catalogSettings = await getCatalogSettingsBySlug(slug);
  const settings =
    catalogSettings || getDefaultCatalogSettings(user.id, user.studio.id);
  const reviewThemeStyle = getStyleForCatalogColor(
    settings.appearance.primaryColor,
    settings.appearance.theme,
  );

  if (!user.subscription.isTrial && !user.subscription.isSubscribed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-background to-muted/30 p-4 shadow-md">
        <div className="max-w-md space-y-4 text-center">
          <div className="mb-2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <span className="text-2xl">!</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Serviço indisponível
          </h1>
          <p className="text-muted-foreground">
            Este estúdio está temporariamente indisponível.
          </p>
        </div>
      </div>
    );
  }

  const cookieStore = await cookies();
  const alreadyReviewed = Boolean(
    cookieStore.get(buildReviewCookieName(slug, appointmentId))?.value,
  );

  return (
    <main
      className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background max-sm:px-4"
      style={reviewThemeStyle}
    >
      <PoweredBy />
      <div className="mx-auto max-w-6xl space-y-6">
        <Header
          studioName={user.studio.name}
          ownerImageUrl={user.imageUrl}
          ownerName={user.name}
          slogan={null}
          styles={user.studio.styles || []}
          show={["styles"]}
        />

        <div className="overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm">
          <PublicReviewForm
            slug={slug}
            appointmentId={appointmentId}
            alreadyReviewed={alreadyReviewed}
          />
        </div>
      </div>
    </main>
  );
}

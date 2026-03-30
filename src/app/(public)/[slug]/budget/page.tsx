import { Header } from "@/components/catalog/header";
import { getUserBySlugStudio } from "@/domains/user/server";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { notFound } from "next/navigation";
import { CreatePublicBudget } from "./components/form/create";
import Link from "next/link";

export default async function PublicBudget({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUserBySlugStudio(slug);
  const budgetThemeStyle = getStyleForCatalogColor(
    user?.catalog?.primaryColor,
    user?.catalog?.theme,
  );

  if (!user) {
    return notFound();
  }

  if (!user.subscription.isTrial && !user.subscription.isSubscribed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-background to-muted/30 p-4 shadow-md">
        <div className="text-center max-w-md space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-2">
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

  return (
    <main
      className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background max-sm:px-4"
      style={budgetThemeStyle}
    >
      <div className="flex items-center text-center px-4 py-4 gap-2 justify-center">
        <p className=" font-semibold uppercase tracking-[0.2em] text-muted-foreground text-xs">
          Powered by
        </p>
        <Link href="/" className="flex items-center gap-2 font-medium">
          <span className="font-(family-name:--font-unbounded)  font-bold tracking-tight bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent">
            Artattoo
          </span>
        </Link>
      </div>
      <div className="max-w-6xl mx-auto  space-y-6">
        <Header
          studioName={user.studio.name}
          ownerImageUrl={user.imageUrl}
          ownerName={user.name}
          slogan={null}
          styles={user.studio.styles || []}
          show={["styles"]}
        />
        <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
          <CreatePublicBudget user={user} />
        </div>
      </div>
    </main>
  );
}

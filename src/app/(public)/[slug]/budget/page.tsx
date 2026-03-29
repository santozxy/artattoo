import { Header } from "@/components/catalog/header";
import { Logo } from "@/components/logo";
import { getUserBySlugStudio } from "@/domains/user/server";
import { getStyleForCatalogColor } from "@/utils/catalog";
import { formatAddress } from "@/utils/location";
import { notFound } from "next/navigation";
import { CreatePublicBudget } from "./components/form/create-public-budget";

export default async function PublicBudget({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUserBySlugStudio(slug);
  const address = formatAddress(user?.studio.address);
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
            Este estúdio não possui uma assinatura ativa no momento. A
            agendamento está temporariamente indisponível.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container max-w-4xl mx-auto h-14 flex items-center justify-center">
          <Logo />
        </div>
      </header>
      <div
        className="container max-w-4xl mx-auto px-4 py-6 space-y-6"
        style={budgetThemeStyle}
      >
        <Header
          address={address}
          studioName={user.studio.name}
          ownerImageUrl={user.imageUrl}
          ownerName={user.name}
          services={user.services || []}
        />
        <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
          <CreatePublicBudget user={user} />
        </div>
      </div>
    </main>
  );
}

import {
  getCatalogSettings,
  getDefaultCatalogSettings,
} from "@/domains/catalog/server";
import { getReviewsByStudioId } from "@/domains/reviews/server";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogEditor } from "./components/editor";
import { EyeIcon } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Configure seu catálogo personalizado",
};

export default async function CatalogPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  const catalogSettings =
    (await getCatalogSettings(user.id)) ||
    getDefaultCatalogSettings(user.id, user.studio.id);
  const reviews = await getReviewsByStudioId(user.id);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Gerencie e visualize as configurações do seu catálogo personalizado.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={`/${user.studio.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-card/40 px-4 py-2 text-sm font-medium text-foreground hover:bg-card/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <EyeIcon className="size-4" />
            Visualizar catálogo
          </Link>
        </div>
      </div>
      <CatalogEditor
        user={user}
        initialSettings={catalogSettings}
        initialReviews={reviews.slice(0, 8)}
      />
    </>
  );
}

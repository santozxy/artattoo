import { getCatalogSettings, getDefaultCatalogSettings } from "@/domains/catalog/server";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogEditor } from "./components/editor";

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

  return <CatalogEditor user={user} initialSettings={catalogSettings} />;
}

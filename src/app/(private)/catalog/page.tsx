import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogSettings } from "./components/settings";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Gerencie as configurações do seu catálogo público",
};

export default async function CatalogPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return <CatalogSettings user={user} />;
}
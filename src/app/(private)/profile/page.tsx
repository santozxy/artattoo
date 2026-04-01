import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Account } from "./components/account";
import { CatalogSettings } from "./components/catalog";
import { Profile } from "./components/profile";
import { Studio } from "./components/studio";
import { SubscriptionManagement } from "./components/subscription";
import { WhatsappManager } from "./components/whatsapp";

export const metadata: Metadata = {
  title: "Perfil",
  description:
    "Gerencie as informações da sua conta, assinatura e horários de funcionamento",
};

export default async function ProfilePage() {
  const user = await getUser();

  console.log("Fetched user data in ProfilePage:", user);

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="catalog">Catálogo</TabsTrigger>
          <TabsTrigger value="studio">Estúdio</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
          <TabsTrigger value="subscription">Assinatura</TabsTrigger>
          <TabsTrigger value="account">Conta</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Profile user={user} />
        </TabsContent>
        <TabsContent value="catalog">
          <CatalogSettings user={user} />
        </TabsContent>
        <TabsContent value="studio">
          <Studio user={user} />
        </TabsContent>
        <TabsContent value="whatsapp">
          <WhatsappManager user={user} />
        </TabsContent>
        <TabsContent value="subscription">
          <SubscriptionManagement user={user} />
        </TabsContent>
        <TabsContent value="account">
          <Account user={user} />
        </TabsContent>
      </Tabs>
    </>
  );
}

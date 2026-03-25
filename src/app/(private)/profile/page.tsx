import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Account } from "./components/account";
import { CatalogSettings } from "./components/catalog";
import { Studio } from "./components/studio";
import { Profile } from "./components/profile";
import { SubscriptionManagement } from "./components/subscription";

export const metadata: Metadata = {
  title: "Perfil",
  description:
    "Gerencie as informações da sua conta, assinatura e horários de funcionamento",
};

export default async function ProfilePage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      {" "}
      <div className="flex flex-col gap-6 p-6">
        <Tabs defaultValue="profile">
          <TabsList>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="catalog">Catálogo</TabsTrigger>
            <TabsTrigger value="studio">Estúdio</TabsTrigger>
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
          <TabsContent value="subscription">
            <SubscriptionManagement user={user} />
          </TabsContent>
          <TabsContent value="account">
            <Account user={user} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

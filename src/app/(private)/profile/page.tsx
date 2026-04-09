import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCustomerInvoices } from "@/domains/stripe/actions";
import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Account } from "./components/account";
import { Limits } from "./components/limits";
import { Profile } from "./components/profile";
import { Studio } from "./components/studio";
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

  const invoices = await getCustomerInvoices();

  return (
    <>
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="studio">Estúdio</TabsTrigger>
          <TabsTrigger value="subscription">Assinatura</TabsTrigger>
          <TabsTrigger value="limits">Limites</TabsTrigger>
          <TabsTrigger value="account">Conta</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Profile user={user} />
        </TabsContent>
        <TabsContent value="studio">
          <Studio user={user} />
        </TabsContent>
        <TabsContent value="subscription">
          <SubscriptionManagement
            subscription={user.subscription}
            invoices={invoices}
          />
        </TabsContent>
        <TabsContent value="limits">
          <Limits studioId={user.studio.id} />
        </TabsContent>
        <TabsContent value="account">
          <Account user={user} />
        </TabsContent>
      </Tabs>
    </>
  );
}

import { UnlockProWhatsapp } from "@/components/unlock-pro/whatsapp";
import { getUser } from "@/domains/user/server";
import { getWhatsappConfig } from "@/domains/whatsapp/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { WhatsappTabs } from "./components/whatsapp-tabs";

export const metadata: Metadata = {
  title: "WhatsApp",
  description: "Gerencie conexão, conversas e automações do WhatsApp",
};

export default async function WhatsappPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.subscription.limits.whatsapp) {
    return <UnlockProWhatsapp />;
  }

  const whatsappConfig = await getWhatsappConfig(user.id);

  return (
    <WhatsappTabs
      instance={user.instance}
      whatsappConfig={whatsappConfig}
    />
  );
}

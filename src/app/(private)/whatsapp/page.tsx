import { UnlockProWhatsapp } from "@/components/unlock-pro/whatsapp";
import { getUser } from "@/domains/user/server";
import { getWhatsappConfig } from "@/domains/whatsapp-config/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Automations } from "./components/automations";
import { Connection } from "./components/connection";

export const metadata: Metadata = {
  title: "WhatsApp",
  description: "Gerencie conexão e automações do WhatsApp",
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
    <div className="flex flex-col gap-6">
      <Connection instance={user.instance} />
      <Automations whatsapp={whatsappConfig} />
    </div>
  );
}

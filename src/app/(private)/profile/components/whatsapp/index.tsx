import { UnlockProWhatsapp } from "@/components/unlock-pro/whatsapp";
import { User } from "@/domains/user/types";
import { Automations } from "./components/automations";
import { Connection } from "./components/connection";

interface WhatsappProfileTabProps {
  user: User;
}

export function WhatsappManager({ user }: WhatsappProfileTabProps) {
  if (!user.subscription.isPro) {
    return <UnlockProWhatsapp />;
  }

  return (
    <div className="flex flex-col gap-6">
      <Connection instance={user.instance} settings={user.whatsapp} />
      <Automations whatsapp={user.whatsapp} />
    </div>
  );
}

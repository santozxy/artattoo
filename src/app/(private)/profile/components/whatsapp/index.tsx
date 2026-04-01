import { User } from "@/domains/user/types";
import { Automations } from "./components/automations";
import { Connection } from "./components/connection";

interface WhatsappProfileTabProps {
  user: User;
}

export function WhatsappManager({ user }: WhatsappProfileTabProps) {
  return (
    <div className="flex flex-col gap-6">
      <Connection instance={user.instance} settings={user.whatsapp} />
      <Automations whatsapp={user.whatsapp} />
    </div>
  );
}

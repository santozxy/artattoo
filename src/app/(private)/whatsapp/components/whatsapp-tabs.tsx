"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getEvolutionConnection } from "@/domains/evolution/client";
import { WhatsappConfig } from "@/domains/whatsapp/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { MessageCircle, Settings } from "lucide-react";
import { Chat } from "./chat";
import { Configurations } from "./configurations";

interface WhatsappTabsProps {
  instance: string;
  whatsappConfig: WhatsappConfig;
}

export function WhatsappTabs({ instance, whatsappConfig }: WhatsappTabsProps) {
  const { data } = useQuery({
    queryKey: queryKeys.whatsapp.status({ instance }),
    queryFn: () => getEvolutionConnection(instance),
    refetchInterval: (query) => {
      const currentState = query.state.data?.state;
      if (!currentState || currentState === "open") {
        return false;
      }
      return 6000;
    },
  });

  const isConnected = data?.state === "open";

  return (
    <Tabs defaultValue="conversations" className="w-full">
      <TabsList className="mb-6">
        <TabsTrigger value="conversations" className="gap-2">
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Conversas</span>
          <span className="sm:hidden">Chat</span>
        </TabsTrigger>
        <TabsTrigger value="configurations" className="gap-2">
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">Configurações</span>
          <span className="sm:hidden">Config</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="conversations">
        <Chat instance={instance} isConnected={isConnected} />
      </TabsContent>

      <TabsContent value="configurations">
        <Configurations
          instance={instance}
          whatsappConfig={whatsappConfig}
        />
      </TabsContent>
    </Tabs>
  );
}

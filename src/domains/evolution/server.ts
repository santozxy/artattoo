import { fetchServerEvolutionApi } from "@/lib/evolution/server";
import { EvolutionConnectQrCode, EvolutionConnection } from "./types";

export async function connectEvolutionInstance(instanceName: string) {
  return fetchServerEvolutionApi<EvolutionConnectQrCode>(
    `/instance/connect/${instanceName}`,
    {
      method: "GET",
    },
  );
}

export async function getEvolutionConnection(instanceName: string) {
  return fetchServerEvolutionApi<EvolutionConnection>(
    `/instance/connectionState/${instanceName}`,
    {
      method: "GET",
    },
  );
}

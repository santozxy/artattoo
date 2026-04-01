import { fetchServerEvolutionApi } from "@/lib/evolution-api/server";
import {
  EvolutionConnectInstanceResponse,
  EvolutionConnectionStateResponse,
} from "./types";

export async function connectEvolutionInstance(instanceName: string) {
  return fetchServerEvolutionApi<EvolutionConnectInstanceResponse>(
    `/instance/connect/${instanceName}`,
    {
      method: "GET",
    },
  );
}

export async function getEvolutionConnectionState(instanceName: string) {
  return fetchServerEvolutionApi<EvolutionConnectionStateResponse>(
    `/instance/connectionState/${instanceName}`,
    {
      method: "GET",
    },
  );
}

import { fetchEvolutionApi } from "@/lib/evolution-api/fetch";
import {
  EvolutionConnectInstanceResponse,
  EvolutionConnectionStateResponse,
} from "./types";

export async function connectEvolutionInstance(instanceName: string) {
  return fetchEvolutionApi<EvolutionConnectInstanceResponse>(
    `/instance/connect/${instanceName}`,
    {
      method: "GET",
    },
  );
}

export async function getEvolutionConnectionState(instanceName: string) {
  return fetchEvolutionApi<EvolutionConnectionStateResponse>(
    `/instance/connectionState/${instanceName}`,
    {
      method: "GET",
    },
  );
}

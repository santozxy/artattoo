"use client";

import { fetchClientEvolutionApi } from "@/lib/evolution-api/client";
import { EvolutionConnection } from "./types";

export async function getEvolutionConnection(instanceName: string) {
  const response = await fetchClientEvolutionApi<EvolutionConnection>(
    `/instance/connectionState/${instanceName}`,
    {
      method: "GET",
    },
  );
  return response.instance;
}

"use client";
import { CepAddress } from "./types";

export async function getAddressByCep(cep: string) {
  try {
    const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);

    if (!response.ok) {
      throw new Error("Erro ao buscar o CEP");
    }

    const data = (await response.json()) as CepAddress;
    return data;
  } catch (error) {
    console.error("Erro ao buscar o CEP:", error);
    throw error;
  }
}

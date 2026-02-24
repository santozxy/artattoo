"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { getAddressByCep } from "@/domains/cep/client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

export function AddressForm() {
  const { control, watch, setValue } = useFormContext();
  const zipCode = watch("company.address.zipCode");

  const { data: address, isLoading } = useQuery({
    queryKey: ["cep", zipCode],
    queryFn: async () => await getAddressByCep(zipCode),
    enabled: !!zipCode && zipCode.replace(/\D/g, "").length === 8,
  });

  useEffect(() => {
    if (address) {
      setValue("company.address.street", address.street);
      setValue("company.address.city", address.city);
      setValue("company.address.neighborhood", address.neighborhood);
      setValue("company.address.state", address.state);
    }
  }, [address, setValue]);

  return (
    <div className=" flex flex-col gap-6">
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <ControlledInput
          control={control}
          name="company.address.zipCode"
          label="CEP"
          required
          rules={{ required: "CEP é obrigatório" }}
          placeholder="CEP"
          disabled={isLoading}
          maskType="cep"
        />
        <ControlledInput
          control={control}
          name="company.address.neighborhood"
          label="Bairro"
          required
          rules={{ required: "Bairro é obrigatório" }}
          placeholder="Bairro"
          disabled={isLoading}
        />
      </div>
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <ControlledInput
          control={control}
          name="company.address.street"
          label="Rua"
          required
          rules={{ required: "Rua é obrigatória" }}
          placeholder="Rua"
          disabled={isLoading}
        />
        <ControlledInput
          control={control}
          name="company.address.number"
          label="Número"
          required
          rules={{ required: "Número é obrigatório" }}
          placeholder="Número"
          disabled={isLoading}
        />
      </div>
      <ControlledInput
        control={control}
        name="company.address.city"
        label="Cidade"
        required
        rules={{ required: "Cidade é obrigatória" }}
        placeholder="Cidade"
        disabled={isLoading}
      />
      <ControlledInput
        control={control}
        name="company.address.state"
        label="Estado"
        required
        rules={{ required: "Estado é obrigatório" }}
        placeholder="Estado"
        disabled={isLoading}
      />
    </div>
  );
}

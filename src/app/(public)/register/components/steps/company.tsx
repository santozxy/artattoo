"use client";

import { useFormContext } from "react-hook-form";
import { ControlledInput } from "@/components/form/controllers/controlled-input";

export function CompanyForm() {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col gap-6">
      <ControlledInput
        control={control}
        name="company.name"
        label="Nome da empresa/negócio"
        placeholder="Digite o nome da empresa ou negócio"
        rules={{ required: "Nome é obrigatório" }}
      />
      <ControlledInput
        control={control}
        name="company.cnpj"
        label="CNPJ"
        maskType="cnpj"
        placeholder="Digite apenas números"
      />
  
        <ControlledInput
          control={control}
          name="company.phone"
          label="Telefone com whatsapp"
          placeholder="Digite o telefone da empresa"
          maskType="phoneMobile"
          rules={{ required: "Telefone é obrigatório" }}
        />
  
      <ControlledInput
        control={control}
        name="company.email"
        label="Email de contato"
        rules={{ required: "Email é obrigatório" }}
        placeholder="Email"
        type="email"
      />
    </div>
  );
}

"use client";

import { useFormContext } from "react-hook-form";
import { ControlledInput } from "@/components/form/controllers/controlled-input";

export function InformationsForm() {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col gap-6">
      <ControlledInput
        control={control}
        name="name"
        label="Nome completo"
        required
        placeholder="Nome completo"
        rules={{ required: "Nome é obrigatório" }}
      />
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <ControlledInput
          control={control}
          name="phone"
          label="Telefone"
          placeholder="Telefone"
          maskType="phoneMobile"
          required
          rules={{ required: "Telefone é obrigatório" }}
        />
        <ControlledInput
          control={control}
          name="email"
          label="Email"
          required
          rules={{ required: "Email é obrigatório" }}
          placeholder="Email"
          type="email"
        />
      </div>
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <ControlledInput
          control={control}
          name="cpf"
          label="CPF"
          placeholder="Digite apenas números"
          maskType="cpf"
          required
          rules={{ required: "CPF é obrigatório" }}
        />
        <ControlledInput
          control={control}
          name="cnpj"
          label="CNPJ"
          maskType="cnpj"
          required
          placeholder="Digite apenas números"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledInput
          control={control}
          name="password"
          label="Senha"
          required
          rules={{ required: "Senha é obrigatória" }}
          placeholder="Senha"
          type="password"
        />

        <ControlledInput
          control={control}
          name="confirmPassword"
          label="Confirmar senha"
          placeholder="Confirmar senha"
          required
          rules={{ required: "Confirme sua senha" }}
          type="password"
        />
      </div>
    </div>
  );
}

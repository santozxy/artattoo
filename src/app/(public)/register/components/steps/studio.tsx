"use client";

import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { CreateUser } from "@/domains/user/types";
import { regexPatterns } from "@/utils/regex";
import { styles } from "@/utils/styles";
import { useFormContext } from "react-hook-form";

export function StudioForm() {
  const { control } = useFormContext<CreateUser>();
  return (
    <div className="flex flex-col gap-6">
      <ControlledInput
        control={control}
        name="studio.name"
        label="Nome do estúdio/negócio"
        placeholder="Digite o nome do estúdio ou negócio"
        rules={{ required: "Nome é obrigatório" }}
      />
      <ControlledInput
        control={control}
        name="studio.cnpj"
        label="CNPJ"
        maskType="cnpj"
        placeholder="Digite apenas números"
      />

      <ControlledInput
        control={control}
        name="studio.phone"
        label="Telefone com WhatsApp"
        placeholder="+55 86 99999-9999"
        maskType="phoneMobile"
        rules={{
          required: "Telefone é obrigatório",
          pattern: {
            value: regexPatterns.phoneMobile,
            message: "Telefone inválido. Use o formato +55 86 99999-9999",
          },
        }}
      />

      <ControlledInput
        control={control}
        name="studio.email"
        label="Email de contato"
        rules={{ required: "Email é obrigatório" }}
        placeholder="Email"
        type="email"
      />

      <ControlledInput
        control={control}
        name="studio.slogan"
        label="Slogan do estúdio"
        placeholder="Ex: Tinta com atitude e identidade"
        rules={{ required: "Slogan é obrigatório" }}
      />

      <ControlledCheckbox
        control={control}
        name="studio.styles"
        label="Estilos que o estúdio aborda"
        options={styles}
        orientation="horizontal"
        rules={{
          validate: (value) =>
            (Array.isArray(value) && value.length > 0) ||
            "Selecione pelo menos um estilo",
        }}
      />
    </div>
  );
}

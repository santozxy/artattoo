"use client";

import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { CreateUser } from "@/domains/user/types";
import { regexPatterns } from "@/utils/regex";
import { services } from "@/utils/services";
import { useFormContext } from "react-hook-form";

export function UserForm() {
  const { control } = useFormContext<CreateUser>();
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
          name="email"
          label="Email"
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
          rules={{ required: "CPF é obrigatório" }}
        />
        <ControlledInput
          control={control}
          name="birthday"
          autoComplete="bday-day"
          label="Data de nascimento"
          maskType="date"
          placeholder="DD/MM/AAAA"
          rules={{ required: "Data de nascimento é obrigatória" }}
        />
      </div>
      <ControlledTextarea
        control={control}
        name="bio"
        label="Fale sobre sua experiência e especialidades"
        placeholder="Ex: 'Tatuador com 10 anos de experiência especializado em tatuagens realistas.'"
        rules={{ required: "A bio é obrigatória" }}
      />
      <ControlledCheckbox
        control={control}
        name="services"
        label="Serviços que deseja oferecer"
        options={services}
        orientation="horizontal"
        rules={{ required: "Selecione pelo menos um serviço" }}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledInput
          control={control}
          name="password"
          label="Senha"
          rules={{ required: "Senha é obrigatória" }}
          placeholder="Senha"
          type="password"
        />

        <ControlledInput
          control={control}
          name="confirmPassword"
          label="Confirmar senha"
          placeholder="Confirmar senha"
          rules={{
            required: "Confirme sua senha",
            validate: (value, formValues) =>
              value === formValues.password || "As senhas não coincidem",
          }}
          type="password"
        />
      </div>
    </div>
  );
}

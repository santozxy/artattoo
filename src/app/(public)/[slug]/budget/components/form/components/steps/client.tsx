import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { validateDate } from "@/utils/date";
import { regexPatterns } from "@/utils/regex";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

export function ClientsStep() {
  const { control, setValue } = useFormContext();

  const name = useWatch({ control, name: "client.name" });
  const phone = useWatch({ control, name: "client.phone" });
  const email = useWatch({ control, name: "client.email" });
  const birthday = useWatch({ control, name: "client.birthday" });
  useEffect(() => {
    if (name || phone || email || birthday) {
      localStorage.setItem(
        "client",
        JSON.stringify({ name, phone, email, birthday }),
      );
    }
  }, [name, phone, email, birthday]);

  useEffect(() => {
    const saved = localStorage.getItem("client");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.name) setValue("client.name", data.name);
      if (data.phone) setValue("client.phone", data.phone);
      if (data.email) setValue("client.email", data.email || null);
      if (data.birthday) setValue("client.birthday", data.birthday || null);
    }
  }, [setValue]);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ControlledInput
        control={control}
        name="client.name"
        label="Nome"
        placeholder="Nome completo"
        rules={{ required: "Nome é obrigatório" }}
      />

      <ControlledInput
        control={control}
        name="client.phone"
        label="Telefone (Whatsapp)"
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
        name="client.email"
        label="Email"
        placeholder="Digite seu email"
      />

      <ControlledInput
        control={control}
        name="client.birthday"
        maskType="date"
        label="Data de nascimento"
        placeholder="DD/MM/AAAA"
        rules={{ validate: validateDate }}
      />
    </div>
  );
}

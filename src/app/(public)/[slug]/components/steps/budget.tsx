"use client";
import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledMultiSelect } from "@/components/form/controllers/controlled-multi-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { useFormContext } from "react-hook-form";
import { bodyPlacements } from "@/utils/budget";
import { ProfessionalOption } from "@/domains/professionals/types";
import { services } from "@/utils/services";
import { useEffect } from "react";

interface BudgetStepFormProps {
  professionals?: ProfessionalOption[];
}

export function BudgetStep({ professionals }: BudgetStepFormProps) {
  const { control, watch, setValue } = useFormContext<CreateBudgetForm>();
  const professionalId = watch("professionalId");
  const professional = professionals?.find(
    (prof) => prof.id === professionalId,
  );
  const service = watch("service");
  const servicesOptions = services.filter((service) =>
    professional?.services.includes(service.id),
  );
  const isTattoo =
    service === "tattoo" ||
    service === "micropigmentation" ||
    service === "removal";

  useEffect(() => {
    if (professional && service && !professional.services.includes(service)) {
      setValue("service", null);
    }
  }, [service, professional, setValue]);

  useEffect(() => {
    if (!isTattoo) {
      setValue("bodyPlacement", null);
      setValue("size", null);
      setValue("referenceImages", []);
    }
  }, [isTattoo, setValue]);

  return (
    <>
      <ControlledCheckbox
        control={control}
        name="service"
        label="Escolha o serviço que deseja"
        options={servicesOptions}
        orientation="horizontal"
        single
      />
      <ControlledCombobox
        control={control}
        name="bodyPlacement"
        label="Qual local do corpo você deseja a tatuagem?"
        placeholder="Selecione o local do corpo"
        options={bodyPlacements[service as keyof typeof bodyPlacements] || []}
        rules={{ required: "Local do corpo é obrigatório" }}
      />
      {isTattoo && (
        <>
          <ControlledInput
            control={control}
            name="size"
            label="Tamanho (cm)"
            placeholder="Tamanho da tatuagem em cm"
            type="number"
            rules={{
              required: "Tamanho é obrigatório",
              min: { value: 1, message: "O tamanho deve ser no mínimo 1 cm" },
            }}
          />
          <ControlledImages
            control={control}
            name="referenceImages"
            label="Fotos da referência"
            placeholder={`Envie até 2 fotos da tatuagem que deseja, as fotos ajudam o tatuador a entender melhor o que você quer!`}
            multiple
            limit={2}
          />
        </>
      )}

      {!isTattoo && (
        <ControlledImages
          control={control}
          name="referenceImages"
          label="Foto de referência"
          placeholder={`Envie uma foto de referência do que deseja, isso ajuda o profissional a entender melhor o que você quer!`}
        />
      )}

      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição detalhada do que deseja"
        placeholder={`Descreva detalhadamente o que deseja, incluindo estilo, cores, elementos, etc. Quanto mais detalhes, melhor!`}
      />
      <ControlledMultiSelect
        control={control}
        name="preferredWeekDays"
        label="Quais dias da semana são melhores para você?"
        placeholder="Selecione os dias da semana"
        options={[
          { id: "sunday", name: "Domingo" },
          { id: "monday", name: "Segunda-feira" },
          { id: "tuesday", name: "Terça-feira" },
          { id: "wednesday", name: "Quarta-feira" },
          { id: "thursday", name: "Quinta-feira" },
          { id: "friday", name: "Sexta-feira" },
          { id: "saturday", name: "Sábado" },
        ]}
      />
      <ControlledCheckbox
        control={control}
        name="preferredShifts"
        label="Qual turno é melhor para você?"
        options={[
          { id: "morning", name: "Manhã" },
          { id: "afternoon", name: "Tarde" },
          { id: "evening", name: "Noite" },
        ]}
        orientation="horizontal"
        rules={{ required: "Turno preferido é obrigatório" }}
      />
    </>
  );
}

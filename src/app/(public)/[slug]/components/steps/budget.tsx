"use client";
import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledMultiSelect } from "@/components/form/controllers/controlled-multi-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { useFormContext } from "react-hook-form";
import { bodyPlacements } from "../helpers";
import { ProfessionalOption } from "@/domains/professionals/types";
import { services } from "@/utils/services";

interface BudgetStepFormProps {
  professionals?: ProfessionalOption[];
}

export function BudgetStep({ professionals }: BudgetStepFormProps) {
  const { control, watch } = useFormContext<CreateBudgetForm>();

  const selectedProfessionalId = watch("professionalId");
  const selectedProfessional = professionals?.find(
    (prof) => prof.id === selectedProfessionalId,
  );

  // Mostra apenas os serviços que o profissional selecionado oferece.
  const servicesOptions = services.filter((service) =>
    selectedProfessional?.services.includes(service.id),
  );

  return (
    <>
      <ControlledCheckbox
        control={control}
        name="service"
        label="Escolha o serviço que deseja"
        options={servicesOptions}
        orientation="horizontal"
      />
      <ControlledCombobox
        control={control}
        name="bodyPlacement"
        label="Local do corpo onde deseja a tatuagem"
        placeholder="Selecione o local do corpo onde deseja a tatuagem"
        options={bodyPlacements.map((placement) => ({
          id: placement.id,
          name: placement.name,
        }))}
        rules={{ required: "Local do corpo é obrigatório" }}
      />

      <ControlledInput
        control={control}
        name="size"
        label="Largura (cm)"
        placeholder="Largura da tatuagem em cm"
        type="number"
        rules={{
          required: "Largura é obrigatória",
          min: { value: 1, message: "A largura deve ser no mínimo 1 cm" },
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
      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição detalhada do que deseja"
        placeholder={`Descreva detalhadamente a tatuagem que deseja, incluindo estilo, cores, elementos, etc. Quanto mais detalhes, melhor!`}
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

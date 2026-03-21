"use client";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledMultiSelect } from "@/components/form/controllers/controlled-multi-select";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { CreateBudgetForm } from "@/domains/budgets/types";
import { useFormContext } from "react-hook-form";
import { bodyPlacements } from "../helpers";

export function BudgetStep() {
  const { control } = useFormContext<CreateBudgetForm>();

  return (
    <>
      <ControlledSelect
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
          min={1}
        />
     
      <ControlledImages
        control={control}
        name="referenceImages"
        label="Fotos da referência"
        placeholder={`Envie até 2 fotos da tatuagem que deseja, as fotos ajudam o tatuador a entender melhor o que você quer!`}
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
        label="Dias da semana preferidos para a realização da tatuagem"
        placeholder="Selecione os dias da semana preferidos para a realização da tatuagem"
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
      <ControlledMultiSelect
        control={control}
        name="preferredShifts"
        label="Turnos preferidos para a realização da tatuagem"
        placeholder="Selecione os turnos preferidos para a realização da tatuagem"
        options={[
          { id: "morning", name: "Manhã" },
          { id: "afternoon", name: "Tarde" },
          { id: "evening", name: "Noite" },
        ]}
        rules={{ required: "Turno preferido é obrigatório" }}
      />
    </>
  );
}

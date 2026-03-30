"use client";

import { ControlledDatePicker } from "@/components/form/controllers/controlled-date-picker";
import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSwitch } from "@/components/form/controllers/controlled-switch";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import { updatePromotion } from "@/domains/promotions/actions";
import type {
    Promotion,
    UpdatePromotion as UpdatePromotionData,
} from "@/domains/promotions/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { useForm, useWatch } from "react-hook-form";

interface UpdatePromotionProps {
  studioId: string;
  promotion: Promotion;
  onSuccess: () => void;
}

export function UpdatePromotion({
  studioId,
  promotion,
  onSuccess,
}: UpdatePromotionProps) {
  const { mutateAsync, isPending } = useServerAction<UpdatePromotionData>({
    mutationFn: (data) => updatePromotion(studioId, promotion.id, data),
    onSuccess: async () => {
      await refetchQuery([queryKeys.promotions.lists()]);
      onSuccess();
      reset();
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<UpdatePromotionData>({
    defaultValues: {
      title: promotion.title,
      description: promotion.description,
      imageUrl: promotion.imageUrl,
      promotionalPrice: promotion.promotionalPrice,
      originalPrice: promotion.originalPrice,
      startsAt: promotion.startsAt,
      endsAt: promotion.endsAt,
      active: promotion.active,
    },
  });

  const startsAt = useWatch({ control, name: "startsAt" });

  const onSubmit = async (data: UpdatePromotionData) => {
    await mutateAsync({
      ...data,
      description: data.description || null,
      imageUrl: data.imageUrl ?? null,
      originalPrice: data.originalPrice ?? null,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <ControlledInput
        control={control}
        name="title"
        label="Título da promoção*"
        placeholder="Ex: Tattoo fine line com 20% OFF"
        maxLength={80}
        rules={{
          required: "O título da promoção é obrigatório",
        }}
      />

      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição"
        placeholder="Detalhes da promoção"
        limit={180}
      />

      <ControlledImages
        control={control}
        name="imageUrl"
        label="Imagem de exibição"
        placeholder="Selecione uma imagem para destacar a promoção"
      />

      <div className="grid grid-cols-2 gap-4">
        <ControlledInput
          control={control}
          name="promotionalPrice"
          label="Preço promocional*"
          placeholder="0,00"
          type="number"
          min={0}
          rules={{
            required: "O preço promocional é obrigatório",
            min: {
              value: 0,
              message: "O preço promocional deve ser maior ou igual a zero",
            },
          }}
        />

        <ControlledInput
          control={control}
          name="originalPrice"
          label="Preço original"
          placeholder="0,00"
          type="number"
          min={0}
          rules={{
            min: {
              value: 0,
              message: "O preço original deve ser maior ou igual a zero",
            },
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <ControlledDatePicker
          control={control}
          name="startsAt"
          label="Início*"
          placeholder="Selecione a data inicial"
          rules={{
            required: "A data inicial é obrigatória",
          }}
        />

        <ControlledDatePicker
          control={control}
          name="endsAt"
          label="Fim*"
          placeholder="Selecione a data final"
          rules={{
            required: "A data final é obrigatória",
            validate: (value) => {
              if (!startsAt || !value) return true;
              return value >= startsAt || "A data final deve ser após o início";
            },
          }}
        />
      </div>

      <ControlledSwitch
        control={control}
        name="active"
        label="Promoção ativa"
        description="Quando ativa, a promoção pode aparecer no catálogo durante o período configurado."
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isPending || !isDirty}
        loading={isPending}
      >
        {isPending ? "Atualizando..." : "Salvar alterações"}
      </Button>
    </form>
  );
}

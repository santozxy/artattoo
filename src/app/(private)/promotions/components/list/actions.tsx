"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Promotion } from "@/domains/promotions/types";
import { DeletePromotion, UpdatePromotion } from "../form";

interface PromotionActionsProps {
  promotion: Promotion;
  studioId: string;
}

export function PromotionActions({
  promotion,
  studioId,
}: PromotionActionsProps) {
  return (
    <>
      <SheetForm
        title="Editar promoção"
        description="Atualize os dados da promoção"
        formComponent={UpdatePromotion}
        formProps={{ studioId, promotion }}
        isEdit
      />
      <DeletePromotion studioId={studioId} promotion={promotion} />
    </>
  );
}

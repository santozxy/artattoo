"use client";

import { BudgetDetailsSection } from "./budget-details-section";
import { BudgetEditSidebar } from "./budget-edit-sidebar";
import { BudgetImagePreviewDialog } from "./budget-image-preview-dialog";
import { BudgetViewHeader } from "./budget-view-header";
import { BudgetUpdateForm, ResponsibleOption } from "./types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { updateBudget } from "@/domains/budgets/actions";
import { Budget } from "@/domains/budgets/types";
import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import {
  formatPreferredShifts,
  formatPreferredWeekDays,
  getBodyPlacementLabel,
} from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { useQuery } from "@tanstack/react-query";
import { Eye } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface BudgetViewDialogProps {
  budget: Budget;
  user: User;
}

export function BudgetViewDialog({ budget, user }: BudgetViewDialogProps) {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const service = serviceLabel[budget.service] || "-";
  const bodyPlacement = getBodyPlacementLabel(budget.bodyPlacement) || "-";
  const price = budget.price ? formatCurrency(budget.price) : "A combinar";
  const weekDays = formatPreferredWeekDays(budget.preferredWeekDays);
  const shifts = formatPreferredShifts(budget.preferredShifts);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<BudgetUpdateForm>({
    defaultValues: {
      price: budget.price,
      professionalId: budget.responsible.id,
    },
  });

  const { mutateAsync, isPending } = useServerAction<BudgetUpdateForm>({
    mutationFn: (data) => updateBudget(user.company.id, budget.id, data),
    onSuccess: async () => {
      await refetchQuery([queryKeys.budgets.lists()]);
      setIsEditing(false);
    },
  });

  const { data: responsibleOptions, isLoading: isLoading } = useQuery({
    queryKey: queryKeys.professionals.select(user.company.id),
    queryFn: async () => getProfessionalsForSelect(user.company.id),
    enabled: open,
    select: (data): ResponsibleOption[] => {
      const options = [
        { id: user.id, name: user.name },
        ...data.map((professional) => ({
          id: professional.id,
          name: professional.name,
        })),
      ];

      return Array.from(
        new Map(options.map((option) => [option.id, option])).values(),
      );
    },
  });

  const handleCancelEdit = () => {
    reset();
    setIsEditing(false);
  };

  const handleEditSubmit = handleSubmit(async (data) => {
    await mutateAsync(data);
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          title="Visualizar orçamento"
        >
          <Eye className="h-4 w-4 text-primary" />
        </Button>
      </DialogTrigger>

      <DialogContent className="flex max-h-[92vh] w-full flex-col gap-0 overflow-hidden border-border/50 bg-background p-0 sm:max-w-none sm:w-[95vw] 2xl:w-350">
        <BudgetViewHeader budget={budget} service={service} />

        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col lg:flex-row">
            <BudgetDetailsSection
              budget={budget}
              bodyPlacement={bodyPlacement}
              price={price}
              weekDays={weekDays}
              shifts={shifts}
              onPreviewImage={setPreviewImage}
            />

            <BudgetEditSidebar
              budget={budget}
              price={price}
              isEditing={isEditing}
              isDirty={isDirty}
              isPending={isPending}
              isLoading={isLoading}
              control={control}
              responsibleOptions={responsibleOptions}
              onStartEdit={() => setIsEditing(true)}
              onCancelEdit={handleCancelEdit}
              onSubmit={handleEditSubmit}
            />
          </div>
        </div>

        <BudgetImagePreviewDialog
          previewImage={previewImage}
          onOpenChange={() => setPreviewImage(null)}
        />
      </DialogContent>
    </Dialog>
  );
}

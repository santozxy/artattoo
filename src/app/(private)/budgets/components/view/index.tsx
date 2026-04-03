"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Budget } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import {
  formatPreferredShifts,
  formatPreferredWeekDays,
  getBodyPlacementLabel,
} from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { Eye } from "lucide-react";
import { useState } from "react";
import { Header } from "./components/header";
import { ImagePreviewDialog } from "./components/image-preview";
import { DetailsSection } from "./components/section";
import { EditSidebar } from "./components/sidebar";

interface BudgetViewDialogProps {
  budget: Budget;
  user: User;
}

export function BudgetViewDialog({ budget, user }: BudgetViewDialogProps) {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const service = serviceLabel[budget.service] || "-";
  const bodyPlacement = getBodyPlacementLabel(budget.bodyPlacement) || "-";
  const price = budget.price ? formatCurrency(budget.price) : "A combinar";
  const weekDays = formatPreferredWeekDays(budget.preferredWeekDays);
  const shifts = formatPreferredShifts(budget.preferredShifts);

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
        <Header budget={budget} service={service} />
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col lg:flex-row">
            <DetailsSection
              budget={budget}
              bodyPlacement={bodyPlacement}
              price={price}
              weekDays={weekDays}
              shifts={shifts}
              onPreviewImage={setPreviewImage}
            />

              <EditSidebar
                budget={budget}
                price={price}
                initialPrice={budget.price}
                studioId={user.studio.id}
                budgetId={budget.id}
                studioAddress={user.studio.address}
                isPro={user.subscription.limits.ai}
              />
          </div>
        </div>
        <ImagePreviewDialog
          previewImage={previewImage}
          onOpenChange={() => setPreviewImage(null)}
        />
      </DialogContent>
    </Dialog>
  );
}

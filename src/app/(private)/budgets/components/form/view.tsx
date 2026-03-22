"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Budget, BudgetStatus, PreferredShift, WeekDay } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { getBodyPlacementLabel } from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { Eye } from "lucide-react";
import { useMemo, useState } from "react";
import { BudgetUpdate } from "./update";

interface BudgetViewDialogProps {
  budget: Budget;
  user: User;
}

const statusLabel: Record<BudgetStatus, string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado",
  canceled: "Cancelado",
};

const weekDayLabel: Record<WeekDay, string> = {
  monday: "Segunda-feira",
  tuesday: "Terça-feira",
  wednesday: "Quarta-feira",
  thursday: "Quinta-feira",
  friday: "Sexta-feira",
  saturday: "Sábado",
  sunday: "Domingo",
};

const preferredShiftLabel: Record<PreferredShift, string> = {
  morning: "Manhã",
  afternoon: "Tarde",
  evening: "Noite",
  night: "Madrugada",
  flexible: "Flexível",
};

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-md border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}

export function BudgetViewDialog({ budget, user }: BudgetViewDialogProps) {
  const [open, setOpen] = useState(false);

  const service = serviceLabel[budget.service] || "-";
  const bodyPlacement = getBodyPlacementLabel(budget.bodyPlacement) || "-";
  const price = budget.price == null ? "A combinar" : formatCurrency(budget.price);

  const weekDays = useMemo(() => {
    if (!budget.preferredWeekDays?.length) return "Não informado";

    return budget.preferredWeekDays
      .map((day) => weekDayLabel[day] || day)
      .join(", ");
  }, [budget.preferredWeekDays]);

  const shifts = useMemo(() => {
    if (!budget.preferredShifts?.length) return "Não informado";

    return budget.preferredShifts
      .map((shift) => preferredShiftLabel[shift] || shift)
      .join(", ");
  }, [budget.preferredShifts]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 sm:hover:bg-transparent"
          title="Visualizar orçamento"
        >
          <Eye className="h-4 w-4 text-info" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Visualizar orçamento</DialogTitle>
          <DialogDescription>
            Confira todos os detalhes do orçamento antes de editar.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailItem label="Cliente" value={budget.client.name} />
          <DetailItem
            label="Telefone do cliente"
            value={budget.client.phone || "Não informado"}
          />
          <DetailItem label="Status" value={statusLabel[budget.status]} />
          <DetailItem label="Serviço" value={service} />
          <DetailItem label="Local do corpo" value={bodyPlacement} />
          <DetailItem label="Responsável" value={budget.responsible.name} />
          <DetailItem label="Preço" value={price} />
          <DetailItem
            label="Tamanho (cm)"
            value={budget.size == null ? "Não informado" : String(budget.size)}
          />
          <DetailItem label="Turnos preferidos" value={shifts} />
          <DetailItem label="Dias preferidos" value={weekDays} />
          <DetailItem
            label="Criado em"
            value={budget.createdAt.toLocaleString("pt-BR")}
          />
          <DetailItem
            label="Atualizado em"
            value={(budget.updatedAt || budget.createdAt).toLocaleString("pt-BR")}
          />
        </div>

        <div className="space-y-2 rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Descrição</p>
          <p className="text-sm font-medium whitespace-pre-wrap">
            {budget.description || "Sem descrição"}
          </p>
        </div>

        <div className="space-y-2 rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Imagens de referência</p>
          {budget.referenceImages?.length ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {budget.referenceImages.map((imageUrl, index) => (
                <a
                  key={imageUrl}
                  href={imageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-primary underline underline-offset-2"
                >
                  Ver imagem {index + 1}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium">Nenhuma imagem enviada</p>
          )}
        </div>

        <DialogFooter className="sm:justify-between gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Fechar
          </Button>
          <SheetForm
            title="Editar orçamento"
            description="Atualize o preço e o responsável pelo orçamento."
            formComponent={BudgetUpdate}
            formProps={{
              companyId: user.company.id,
              user,
              budget,
              onSuccess: () => {},
            }}
            customButton={<Button>Ir para edição</Button>}
            onOpenChange={(sheetOpen) => {
              if (sheetOpen) {
                setOpen(false);
              }
            }}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

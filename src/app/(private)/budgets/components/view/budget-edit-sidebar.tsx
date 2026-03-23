import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Budget } from "@/domains/budgets/types";
import { getFirstAndLastName } from "@/utils/text";
import { Check, Pencil, User as UserIcon, X } from "lucide-react";
import { Control } from "react-hook-form";
import { BudgetUpdateForm, ResponsibleOption } from "./types";

interface BudgetEditSidebarProps {
  budget: Budget;
  price: string;
  isEditing: boolean;
  isPending: boolean;
  isDirty: boolean;
  isLoading: boolean;
  control: Control<BudgetUpdateForm>;
  responsibleOptions?: ResponsibleOption[];
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
}

export function BudgetEditSidebar({
  budget,
  price,
  isEditing,
  isPending,
  isDirty,
  isLoading,
  control,
  responsibleOptions,
  onStartEdit,
  onCancelEdit,
  onSubmit,
}: BudgetEditSidebarProps) {
  return (
    <div className="w-full shrink-0 border-t border-border/50 bg-muted/20 p-6 lg:w-80 lg:border-t-0 lg:border-l">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Gerenciar orçamento</h3>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Cancelar
          </button>
        )}
      </div>

      {!isEditing ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-border/50 bg-background p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Responsável atual
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <UserIcon className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm font-medium">
                {budget.responsible.name}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-border/50 bg-background p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Valor atual
            </p>
            <p className="mt-1 text-lg font-semibold text-primary">{price}</p>
          </div>

          <Button onClick={onStartEdit} className="w-full" variant="outline">
            <Pencil className="mr-2 h-4 w-4" />
            Editar
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <ControlledInput
            control={control}
            name="price"
            label="Novo preço*"
            placeholder="0,00"
            type="number"
            step="0.01"
            className="bg-background"
            rules={{
              required: "O preço é obrigatório",
              validate: (value) => {
                const num = typeof value === "number" ? value : Number(value);
                if (!Number.isFinite(num) || num <= 0) {
                  return "Informe um preço maior que zero";
                }
                return true;
              },
            }}
          />

          <ControlledSelect
            control={control}
            name="professionalId"
            label="Responsável*"
            placeholder="Selecione"
            loading={isLoading}
            disabled={isLoading}
            options={responsibleOptions?.map((professional) => ({
              id: professional.id,
              name: getFirstAndLastName(professional.name),
            }))}
            rules={{ required: "Selecione o responsável" }}
          />

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              className="flex-1"
              onClick={onCancelEdit}
            >
              <X className="mr-1.5 h-4 w-4" />
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isPending || !isDirty}
            >
              {isPending ? (
                <>
                  <Spinner className="mr-1.5 h-4 w-4" />
                  Salvando...
                </>
              ) : (
                <>
                  <Check className="mr-1.5 h-4 w-4" />
                  Salvar
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

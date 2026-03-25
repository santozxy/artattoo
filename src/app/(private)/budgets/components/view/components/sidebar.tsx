import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { updateBudget } from "@/domains/budgets/actions";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Check, Pencil, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { UpdateForm } from "../types";

interface EditSidebarProps {
  price: string;
  initialPrice: number | null;
  studioId: string;
  budgetId: string;
}

export function EditSidebar({
  price,
  initialPrice,
  studioId,
  budgetId,
}: EditSidebarProps) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<UpdateForm>({
    defaultValues: {
      price: initialPrice,
    },
  });

  useEffect(() => {
    reset({ price: initialPrice });
  }, [initialPrice, reset]);

  const { mutateAsync, isPending } = useServerAction<UpdateForm>({
    mutationFn: (data) => updateBudget(studioId, budgetId, data),
    onSuccess: async (_, variables) => {
      await refetchQuery([queryKeys.budgets.lists()]);
      setIsEditing(false);
      reset(variables);
    },
  });

  const handleCancelEdit = () => {
    reset({ price: initialPrice });
    setIsEditing(false);
  };

  const handleEditSubmit = handleSubmit(async (data) => {
    await mutateAsync(data);
  });

  return (
    <div className="w-full shrink-0 sm:border border-t bg-muted/20 p-6 lg:w-80 sm:m-6 sm:rounded-xl">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Gerenciar orçamento</h3>
      </div>
      {!isEditing ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-border/50 bg-background p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Valor atual
            </p>
            <p className="mt-1 text-lg font-semibold text-primary">{price}</p>
          </div>

          <Button
            onClick={() => setIsEditing(true)}
            className="w-full"
            variant="outline"
          >
            <Pencil className="mr-2 h-4 w-4" />
            Editar
          </Button>
        </div>
      ) : (
        <form onSubmit={handleEditSubmit} className="space-y-4">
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

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleCancelEdit}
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

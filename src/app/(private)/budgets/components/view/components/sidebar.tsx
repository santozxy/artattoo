import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { AIBadge } from "@/components/ui/ai-badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { updateBudget } from "@/domains/budgets/actions";
import { getBudgetPriceSuggestion } from "@/domains/budgets/client";
import { Budget, BudgetPriceSuggestion } from "@/domains/budgets/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { formatCurrency } from "@/utils/text";
import { Check, Pencil, WandSparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { UpdateForm } from "../types";

interface EditSidebarProps {
  budget: Budget;
  price: string;
  initialPrice: number | null;
  isPro: boolean;
  studioAddress?: {
    city?: string | null;
    state?: string | null;
    neighborhood?: string | null;
    zipCode?: string | null;
  };
  studioId: string;
  budgetId: string;
}

export function EditSidebar({
  budget,
  price,
  initialPrice,
  isPro,
  studioAddress,
  studioId,
  budgetId,
}: EditSidebarProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [suggestion, setSuggestion] = useState<BudgetPriceSuggestion | null>(
    null,
  );
  const [lastAppliedSuggestedPrice, setLastAppliedSuggestedPrice] = useState<
    number | null
  >(null);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);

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

  const { mutateAsync, isPending } = useServerAction<UpdateForm>({
    mutationFn: (data) => updateBudget(studioId, budgetId, data),
    onSuccess: async (_, variables) => {
      await refetchQuery(queryKeys.budgets.lists());
      await refetchQuery(queryKeys.budgets.paginatedList());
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

  const handleApplySuggestedPrice = async () => {
    if (!isPro) {
      return;
    }

    if (
      typeof suggestion?.suggestedPrice !== "number" ||
      !Number.isFinite(suggestion.suggestedPrice) ||
      suggestion.suggestedPrice <= 0
    ) {
      return;
    }

    setSuggestionError(null);
    await mutateAsync({ price: suggestion.suggestedPrice });
    setLastAppliedSuggestedPrice(suggestion.suggestedPrice);
  };

  const handleGenerateSuggestion = async () => {
    if (!isPro) {
      setSuggestionError("A sugestão por IA está disponível apenas no plano Pro.");
      return;
    }

    setSuggestionError(null);
    setIsLoadingSuggestion(true);

    try {
      const result = await getBudgetPriceSuggestion({
        service: budget.service,
        bodyPlacement: budget.bodyPlacement,
        size: budget.size,
        description: budget.description,
        preferredShifts: budget.preferredShifts,
        preferredWeekDays: budget.preferredWeekDays,
        currentPrice: initialPrice,
        referenceImages: budget.referenceImages ?? [],
        referenceImagesCount: budget.referenceImages?.length ?? 0,
        marketContext: {
          city: studioAddress?.city,
          state: studioAddress?.state,
          neighborhood: studioAddress?.neighborhood,
          zipCode: studioAddress?.zipCode,
          country: "Brasil",
          currency: "BRL",
        },
      });

      setSuggestion(result);
    } catch (error) {
      console.error("Error generating budget suggestion", error);
      setSuggestionError(
        "Não foi possível gerar a sugestão de preço agora. Tente novamente.",
      );
    } finally {
      setIsLoadingSuggestion(false);
    }
  };

  const suggestedPrice =
    typeof suggestion?.suggestedPrice === "number"
      ? formatCurrency(suggestion.suggestedPrice)
      : "Sem valor sugerido";

  const canApplySuggestedPrice =
    typeof suggestion?.suggestedPrice === "number" &&
    Number.isFinite(suggestion.suggestedPrice) &&
    suggestion.suggestedPrice > 0 &&
    suggestion.suggestedPrice !== lastAppliedSuggestedPrice;

  useEffect(() => {
    reset({ price: initialPrice });
  }, [initialPrice, reset]);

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
            Editar preço
          </Button>

          <div className="rounded-xl border border-primary/25 bg-linear-to-br from-primary/15 via-background to-primary/5 p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold sm:justify-between">
              <span>Preço sugerido</span>
              <AIBadge label="Artattoo IA" className="px-2.5 py-0.5" />
            </div>
            {isLoadingSuggestion ? (
              <div className="rounded-lg border border-border/60 bg-background/80 p-3">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Spinner className="h-4 w-4" />
                  Gerando sugestão da IA...
                </p>
              </div>
            ) : !isPro ? (
              <div className="rounded-lg border border-dashed border-border/70 bg-background/70 p-3 text-sm text-muted-foreground">
                Recurso disponível apenas para assinantes Pro.
              </div>
            ) : suggestion ? (
              <div className="space-y-3">
                <div className="rounded-lg border border-border/70 bg-background/90 p-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Valor recomendado
                  </p>
                  <p className="mt-1 text-xl font-bold text-primary">
                    {suggestedPrice}
                  </p>
                </div>

                <div className="rounded-lg border border-border/70 bg-background/70 p-3">
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Motivo
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {suggestion.reason}
                  </p>
                </div>

                {canApplySuggestedPrice ? (
                  <Button
                    type="button"
                    className="w-full"
                    onClick={handleApplySuggestedPrice}
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Spinner className="mr-1.5 h-4 w-4" />
                        Aplicando...
                      </>
                    ) : (
                      <>
                        <Check className="mr-1.5 h-4 w-4" />
                        Usar preço sugerido
                      </>
                    )}
                  </Button>
                ) : (
                  <p className="rounded-md border border-border/60 bg-background/80 p-2 text-center text-xs text-muted-foreground">
                    Gere uma nova sugestão para aplicar outro valor.
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border/70 bg-background/70 p-3 text-sm text-muted-foreground">
                Gere uma sugestão da IA com base nas informações deste
                orçamento.
              </div>
            )}

            {suggestionError ? (
              <p className="mt-3 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs text-destructive">
                {suggestionError}
              </p>
            ) : null}

            <Button
              type="button"
              onClick={handleGenerateSuggestion}
              className="mt-3 w-full"
              variant={suggestion ? "outline" : "default"}
              disabled={isLoadingSuggestion || !isPro}
            >
              <WandSparkles className="mr-2 h-4 w-4" />
              {isPro
                ? suggestion
                  ? "Atualizar sugestão"
                  : "Gerar sugestão com IA"
                : "Disponível no plano Pro"}
            </Button>
          </div>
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

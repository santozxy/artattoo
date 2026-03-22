"use client";

import { CreateBudgetForm } from "@/domains/budgets/types";
import { ProfessionalOption } from "@/domains/professionals/types";
import { getFirstAndLastName, getUserInitials } from "@/utils/text";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

interface ProfessionalStepFormProps {
  professionals?: ProfessionalOption[];
  isLoading: boolean;
}

export function ProfessionalStep({
  professionals,
  isLoading,
}: ProfessionalStepFormProps) {
  const { setValue, watch } = useFormContext<CreateBudgetForm>();

  const selectedProfessionalId = watch("professionalId");

  useEffect(() => {
    if (!selectedProfessionalId && professionals?.length && professionals[0]) {
      setValue("professionalId", professionals[0].id, {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
  }, [professionals, selectedProfessionalId, setValue]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-foreground">
          Escolha seu tatuador
        </h2>
        <p className="text-muted-foreground">
          Veja os profissionais disponíveis e selecione quem você prefere para o
          seu orçamento.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-xl border bg-muted/40"
            />
          ))}
        </div>
      ) : professionals?.length === 0 ? (
        <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
          Nenhum profissional disponível no momento.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {professionals?.map((professional, index) => {
            const isSelected = selectedProfessionalId === professional.id;
            return (
              <button
                key={professional.id}
                type="button"
                onClick={() =>
                  setValue("professionalId", professional.id, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                aria-pressed={isSelected}
                className={[
                  "w-full rounded-xl border p-4 text-left transition",
                  "hover:border-primary/60 hover:bg-muted/30",
                  isSelected
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border bg-background",
                ].join(" ")}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-muted text-sm font-semibold text-foreground bg-cover bg-center"
                    style={
                      professional.imageUrl
                        ? { backgroundImage: `url(${professional.imageUrl})` }
                        : undefined
                    }
                  >
                    {!professional.imageUrl &&
                      getUserInitials(professional.name || "Profissional")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-semibold text-foreground">
                        {getFirstAndLastName(professional.name)}
                      </p>
                      {index === 0 && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          Dono
                        </span>
                      )}
                    </div>

                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {professional.bio ||
                        "Especialista em tattoos personalizadas."}
                    </p>
                  </div>

                  <div
                    className={[
                      "mt-1 flex h-5 w-5 items-center justify-center rounded-full border text-xs",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/40 text-transparent",
                    ].join(" ")}
                  >
                    ✓
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

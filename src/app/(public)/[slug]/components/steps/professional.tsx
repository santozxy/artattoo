"use client";

import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { User } from "@/domains/user/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";

interface ProfessionalStepFormProps {
  user: User;
}

type ProfessionalSelectItem = {
  id: string | number;
  name: string;
  imageUrl?: string | null;
  bio?: string | null;
};

export function ProfessionalStep({ user }: ProfessionalStepFormProps) {
  const { setValue, watch } = useFormContext();

  const { data, isLoading } = useQuery({
    queryKey: [queryKeys.professionals.list(), user.company.id],
    queryFn: async () => getProfessionalsForSelect(user.company.id),
  });

  const owner: ProfessionalSelectItem = {
    id: user.id,
    name: user.name,
    imageUrl: user.imageUrl,
    bio: user.bio,
  };

  const professionals: ProfessionalSelectItem[] = [
    ...(data || []),
    owner,
  ].filter(
    (professional, index, array) =>
      array.findIndex((item) => String(item.id) === String(professional.id)) ===
      index,
  );

  const selectedProfessionalId = watch("professionalId");

  useEffect(() => {
    if (!selectedProfessionalId && professionals.length > 0) {
      setValue("professionalId", professionals[0].id, {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
  }, [professionals, selectedProfessionalId, setValue]);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-foreground">
          Escolha seu tatuador
        </h2>
        <p className="text-muted-foreground">
          Veja os profissionais disponíveis e selecione quem você prefere para o
          seu agendamento.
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
      ) : professionals.length === 0 ? (
        <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
          Nenhum profissional disponível no momento.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {professionals.map((professional) => {
            const isSelected =
              String(selectedProfessionalId ?? "") === String(professional.id);

            return (
              <button
                key={String(professional.id)}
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
                    {!professional.imageUrl && getInitials(professional.name)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-semibold text-foreground">
                        {professional.name}
                      </p>
                      {String(professional.id) === String(user.id) && (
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

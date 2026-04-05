"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { GlobeIcon } from "lucide-react";
import type { Control } from "react-hook-form";

interface SeoTabProps {
  control: Control<CatalogSettingsForm>;
  slug: string;
}

export function SeoTab({ control, slug }: SeoTabProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold">SEO</h3>
        <p className="text-sm text-muted-foreground">
          Otimize sua página para mecanismos de busca
        </p>
      </div>

      <div className="space-y-4">
        <ControlledInput
          control={control}
          name="seoTitle"
          label="Título da página"
          placeholder="Ex: João Silva - Tatuador em São Paulo"
        />

        <ControlledTextarea
          control={control}
          name="seoDescription"
          label="Descrição da página"
          placeholder="Ex: Tatuador especializado em realismo e black work. Mais de 10 anos de experiência. Agende seu orçamento!"
        />
      </div>

      {/* Preview */}
      <div className="space-y-3">
        <p className="text-sm font-medium">Preview no Google</p>
        <div className="rounded-lg border border-border/70 bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GlobeIcon className="size-4" />
            <span>seusite.com/{slug}</span>
          </div>
          <p className="mt-1 text-lg font-medium text-blue-600">
            Título da sua página
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">
            Descrição da sua página que aparecerá nos resultados de busca do
            Google...
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong>Dica:</strong> Use palavras-chave relevantes como sua
          especialidade, cidade e tipo de trabalho para melhorar seu
          posicionamento nos resultados de busca.
        </p>
      </div>
    </div>
  );
}

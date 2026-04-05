"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { UnlockProCatalogSeo } from "@/components/unlock-pro/catalog";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { GlobeIcon } from "lucide-react";
import type { Control } from "react-hook-form";
import { useWatch } from "react-hook-form";

interface SeoTabProps {
  control: Control<CatalogSettingsForm>;
  slug: string;
  studioName: string;
  isPro: boolean;
}

export function SeoTab({ control, slug, studioName, isPro }: SeoTabProps) {
  const [seoTitle, seoDescription] = useWatch({
    control,
    name: ["seoTitle", "seoDescription"],
  });

  const previewTitle = seoTitle?.trim() || `${studioName} | Catálogo`;
  const previewDescription =
    seoDescription?.trim() ||
    `Conheça o catálogo de ${studioName}, veja estilos, avaliações e solicite seu orçamento.`;

  return (
    <div className="space-y-4 rounded-lg border border-border/70 px-4 py-5">
      <p className="font-medium">SEO</p>

      {isPro ? (
        <>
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
        </>
      ) : (
        <UnlockProCatalogSeo />
      )}

      <div className="space-y-3 rounded-md border border-border/70 bg-card p-4">
        <p className="text-sm font-medium">Preview no Google</p>
        <div className="rounded-lg border border-border/60 bg-background p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GlobeIcon className="size-4" />
            <span>seusite.com/{slug}</span>
          </div>
          <p className="mt-1 text-lg font-medium text-primary">
            {previewTitle}
          </p>
          <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
            {previewDescription}
          </p>
        </div>
      </div>

      <div className="rounded-md border border-border/70 bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong>Dica:</strong> Use palavras-chave relevantes como sua
          especialidade, cidade e tipo de trabalho para melhorar seu
          posicionamento nos resultados de busca.
        </p>
      </div>
    </div>
  );
}

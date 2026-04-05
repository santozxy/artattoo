"use client";

import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { UnlockProCatalogMainSection } from "@/components/unlock-pro/catalog";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { useMemo } from "react";
import type { Control } from "react-hook-form";

interface ContentTabProps {
  control: Control<CatalogSettingsForm>;
  isPro: boolean;
}

export function ContentTab({ control, isPro }: ContentTabProps) {
  const galleryLayoutOptions = useMemo(
    () => [
      { id: "grid", name: "Grade" },
      { id: "masonry", name: "Masonry" },
      { id: "carousel", name: "Carrossel" },
    ],
    [],
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-lg border border-border/70 px-4 py-5">
        <p className="font-medium">Seção Principal</p>
        {isPro ? (
          <>
            <ControlledImages
              control={control}
              name="hero.backgroundImage"
              label="Imagem de fundo"
              placeholder="Adicione uma imagem de fundo para o topo do catálogo"
            />
            <ControlledInput
              control={control}
              name="hero.overlayOpacity"
              label="Opacidade do overlay (%)"
              placeholder="60"
              type="number"
              min={0}
              max={100}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <ControlledInput
                control={control}
                name="hero.badgeText"
                label="Texto do badge"
                placeholder="Catálogo ativo"
              />
              <ControlledInput
                control={control}
                name="hero.ctaText"
                label="Texto do botão principal"
                placeholder="Solicitar orçamento"
              />
            </div>
            <ControlledInput
              control={control}
              name="hero.ctaSecondaryText"
              label="Texto do botão secundário"
              placeholder="Ver trabalhos"
            />
          </>
        ) : (
          <UnlockProCatalogMainSection />
        )}
      </div>

      <div className="space-y-4 rounded-lg border border-border/70 px-4 py-5">
        <p className="font-medium">Galeria</p>
        <ControlledImages
          control={control}
          name="workImages"
          label="Imagens do portfólio"
          placeholder="Adicione imagens dos seus trabalhos"
          multiple
          limit={16}
        />

        <ControlledSelect
          control={control}
          name="gallery.layout"
          label="Layout da galeria"
          placeholder="Selecione o layout"
          options={galleryLayoutOptions}
          className="w-full"
        />
      </div>
    </div>
  );
}

"use client";

import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { useMemo } from "react";
import type { Control } from "react-hook-form";

interface ContentTabProps {
  control: Control<CatalogSettingsForm>;
}

export function ContentTab({ control }: ContentTabProps) {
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
        <p className="font-medium">Hero</p>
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

      <div className="space-y-4 rounded-lg border border-border/70 px-4 py-5">
        <p className="font-medium">Redes sociais</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <ControlledInput
            control={control}
            name="socialLinks.instagram"
            label="Instagram"
            placeholder="@seuusuario"
          />
          <ControlledInput
            control={control}
            name="socialLinks.facebook"
            label="Facebook"
            placeholder="URL do perfil"
          />
          <ControlledInput
            control={control}
            name="socialLinks.tiktok"
            label="TikTok"
            placeholder="@seuusuario"
          />
          <ControlledInput
            control={control}
            name="socialLinks.youtube"
            label="YouTube"
            placeholder="URL do canal"
          />
        </div>
      </div>
    </div>
  );
}

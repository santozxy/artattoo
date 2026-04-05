"use client";

import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { Switch } from "@/components/ui/switch";
import { useMemo } from "react";
import type { Control, UseFormSetValue, UseFormWatch } from "react-hook-form";

interface ContentTabProps {
  control: Control<CatalogSettingsForm>;
  watch: UseFormWatch<CatalogSettingsForm>;
  setValue: UseFormSetValue<CatalogSettingsForm>;
}

export function ContentTab({ control, watch, setValue }: ContentTabProps) {
  const sections = watch("sections");

  const galleryLayoutOptions = useMemo(
    () => [
      { id: "grid", name: "Grade" },
      { id: "masonry", name: "Masonry" },
      { id: "carousel", name: "Carrossel" },
    ],
    [],
  );

  const showReviews = Boolean(
    sections.find((section) => section.id === "reviews")?.enabled,
  );
  const showGallery = Boolean(
    sections.find((section) => section.id === "gallery")?.enabled,
  );

  const updateSectionVisibility = (
    sectionId: "reviews" | "gallery",
    enabled: boolean,
  ) => {
    const updatedSections = sections.map((section) =>
      section.id === sectionId ? { ...section, enabled } : section,
    );
    setValue("sections", updatedSections, { shouldDirty: true });
  };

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
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-md border border-border/70 px-3 py-2">
            <div>
              <p className="text-sm font-medium">Exibir galeria</p>
              <p className="text-xs text-muted-foreground">
                Mostra ou oculta a seção de galeria no catálogo
              </p>
            </div>
            <Switch
              checked={showGallery}
              onCheckedChange={(checked) =>
                updateSectionVisibility("gallery", checked)
              }
            />
          </div>

          <div className="flex items-center justify-between rounded-md border border-border/70 px-3 py-2">
            <div>
              <p className="text-sm font-medium">Exibir avaliações</p>
              <p className="text-xs text-muted-foreground">
                Mostra ou oculta a seção de avaliações no catálogo
              </p>
            </div>
            <Switch
              checked={showReviews}
              onCheckedChange={(checked) =>
                updateSectionVisibility("reviews", checked)
              }
            />
          </div>
        </div>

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

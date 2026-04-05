"use client";

import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { Switch } from "@/components/ui/switch";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import { catalogNamedColorOptions } from "@/utils/colors";
import { useMemo } from "react";
import { useWatch, type Control, type UseFormSetValue } from "react-hook-form";

interface AppearanceTabProps {
  control: Control<CatalogSettingsForm>;
  setValue: UseFormSetValue<CatalogSettingsForm>;
  isPro: boolean;
}

export function AppearanceTab({
  control,
  setValue,
  isPro,
}: AppearanceTabProps) {
  const showParticles = Boolean(
    useWatch({ control, name: "appearance.showParticles" }),
  );
  const showGallery = Boolean(useWatch({ control, name: "appearance.showGallery" }));
  const showReviews = Boolean(useWatch({ control, name: "appearance.showReviews" }));


  const themeOptions = useMemo(
    () => [
      { id: "dark", name: "Escuro" },
      { id: "light", name: "Claro" },
    ],
    [],
  );

  const fontStyleOptions = useMemo(
    () => [
      { id: "modern", name: "Moderno" },
      { id: "classic", name: "Clássico" },
      { id: "bold", name: "Ousado" },
    ],
    [],
  );

  const borderRadiusOptions = useMemo(
    () => [
      { id: "none", name: "Sem bordas" },
      { id: "small", name: "Pequeno" },
      { id: "medium", name: "Médio" },
      { id: "large", name: "Grande" },
    ],
    [],
  );

  const colorOptions = useMemo(
    () =>
      catalogNamedColorOptions.map((color) => ({
        ...color,
        customItem: (
          <div className="flex w-full items-center gap-2">
            <span
              className="size-4 shrink-0 rounded-full border border-border/60"
              style={{ backgroundColor: color.id }}
            />
            <span className="truncate">{color.name}</span>
            <span className="ml-auto text-xs text-muted-foreground">
              {color.id}
            </span>
          </div>
        ),
      })),
    [],
  );

  return (
    <div className="space-y-4 rounded-lg border border-border/70 px-4 py-5">
      <p className="font-medium">Aparência</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <ControlledSelect
          control={control}
          name="appearance.theme"
          label="Tema"
          placeholder="Selecione o tema"
          options={themeOptions}
          className="w-full"
        />

        <ControlledCombobox
          control={control}
          name="appearance.primaryColor"
          label="Cor primária"
          placeholder="Selecione uma cor"
          searchPlaceholder="Busque por nome (ex: dourado, verde neon)"
          noOptionsMessage="Nenhuma cor encontrada"
          options={colorOptions}
          className="w-full"
        />

        <ControlledSelect
          control={control}
          name="appearance.fontStyle"
          label="Estilo de fonte"
          placeholder="Selecione o estilo"
          options={fontStyleOptions}
          className="w-full"
          disabled={!isPro}
        />

        <ControlledSelect
          control={control}
          name="appearance.borderRadius"
          label="Arredondamento de bordas"
          placeholder="Selecione o estilo"
          options={borderRadiusOptions}
          className="w-full"
          disabled={!isPro}
        />
      </div>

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
            setValue("appearance.showGallery", checked, {
              shouldDirty: true,
            })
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
            setValue("appearance.showReviews", checked, {
              shouldDirty: true,
            })
          }
        />
      </div>

      <div className="flex items-center justify-between rounded-md border border-border/70 px-3 py-2">
        <div>
          <p className="text-sm font-medium">Exibir partículas</p>
          <p className="text-xs text-muted-foreground">
            Mostra ou oculta o efeito visual de partículas no fundo
          </p>
        </div>
        <Switch
          checked={showParticles}
          onCheckedChange={(checked) =>
            setValue("appearance.showParticles", checked, {
              shouldDirty: true,
            })
          }
        />
      </div>
    </div>
  );
}

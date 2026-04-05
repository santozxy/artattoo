"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  type LandingSection,
  SECTION_LABELS,
  type CatalogSettingsForm,
} from "@/domains/catalog/types";
import { cn } from "@/lib/shadcn/utils";
import {
  GripVerticalIcon,
  ImageIcon,
  LayoutIcon,
  MapPinIcon,
  MessageSquareIcon,
  MousePointerClickIcon,
  SparklesIcon,
  StarIcon,
  UserIcon,
} from "lucide-react";
import { useCallback } from "react";
import type { Control, UseFormSetValue, UseFormWatch } from "react-hook-form";

interface SectionsTabProps {
  control: Control<CatalogSettingsForm>;
  watch: UseFormWatch<CatalogSettingsForm>;
  setValue: UseFormSetValue<CatalogSettingsForm>;
}

const SECTION_ICONS = {
  hero: SparklesIcon,
  about: UserIcon,
  services: LayoutIcon,
  gallery: ImageIcon,
  promotions: StarIcon,
  reviews: MessageSquareIcon,
  location: MapPinIcon,
  cta: MousePointerClickIcon,
};

export function SectionsTab({ watch, setValue }: SectionsTabProps) {
  const sections = watch("sections");

  const toggleSection = useCallback(
    (sectionId: string) => {
      const updatedSections = sections.map((section) =>
        section.id === sectionId
          ? { ...section, enabled: !section.enabled }
          : section
      );
      setValue("sections", updatedSections, { shouldDirty: true });
    },
    [sections, setValue]
  );

  const moveSection = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (toIndex < 0 || toIndex >= sections.length) return;

      const newSections = [...sections];
      const [moved] = newSections.splice(fromIndex, 1);
      newSections.splice(toIndex, 0, moved);

      // Atualiza a ordem
      const reordered = newSections.map((section, index) => ({
        ...section,
        order: index,
      }));

      setValue("sections", reordered, { shouldDirty: true });
    },
    [sections, setValue]
  );

  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold">Seções da Landing Page</h3>
        <p className="text-sm text-muted-foreground">
          Ative ou desative seções e reorganize a ordem de exibição
        </p>
      </div>

      <div className="space-y-2">
        {sortedSections.map((section, index) => (
          <SectionItem
            key={section.id}
            section={section}
            index={index}
            totalSections={sortedSections.length}
            onToggle={() => toggleSection(section.id)}
            onMoveUp={() => moveSection(index, index - 1)}
            onMoveDown={() => moveSection(index, index + 1)}
          />
        ))}
      </div>

      <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong>Dica:</strong> A seção Hero é sempre exibida no topo. Use os
          botões de seta para reorganizar as outras seções.
        </p>
      </div>
    </div>
  );
}

interface SectionItemProps {
  section: LandingSection;
  index: number;
  totalSections: number;
  onToggle: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

function SectionItem({
  section,
  index,
  totalSections,
  onToggle,
  onMoveUp,
  onMoveDown,
}: SectionItemProps) {
  const Icon = SECTION_ICONS[section.id] || LayoutIcon;
  const isHero = section.id === "hero";

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border/70 bg-card p-4 transition-colors",
        !section.enabled && "opacity-50"
      )}
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <GripVerticalIcon className="size-4" />
      </div>

      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-5 text-primary" />
      </div>

      <div className="flex-1">
        <p className="font-medium">{SECTION_LABELS[section.id]}</p>
        <p className="text-xs text-muted-foreground">
          {getSectionDescription(section.id)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {!isHero && (
          <>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={onMoveUp}
              disabled={index === 0}
            >
              <span className="sr-only">Mover para cima</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={onMoveDown}
              disabled={index === totalSections - 1}
            >
              <span className="sr-only">Mover para baixo</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Button>
          </>
        )}
        <Switch
          checked={section.enabled}
          onCheckedChange={onToggle}
          disabled={isHero}
        />
      </div>
    </div>
  );
}

function getSectionDescription(sectionId: string): string {
  const descriptions: Record<string, string> = {
    hero: "Cabeçalho principal com seu nome e destaque",
    about: "Apresentação sobre você e seu trabalho",
    services: "Lista de serviços oferecidos",
    gallery: "Galeria de fotos dos seus trabalhos",
    promotions: "Promoções e ofertas especiais ativas",
    reviews: "Avaliações e depoimentos de clientes",
    location: "Mapa e endereço do estúdio",
    cta: "Chamada para ação com botão de contato",
  };
  return descriptions[sectionId] || "";
}

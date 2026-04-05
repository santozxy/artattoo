"use client";

import { ControlledImages } from "@/components/form/controllers/controlled-images";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledSwitch } from "@/components/form/controllers/controlled-switch";
import { ControlledTextArea } from "@/components/form/controllers/controlled-text-area";
import type { CatalogSettingsForm } from "@/domains/catalog/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useMemo } from "react";
import type { Control } from "react-hook-form";

interface ContentTabProps {
  control: Control<CatalogSettingsForm>;
}

export function ContentTab({ control }: ContentTabProps) {
  const heroLayoutOptions = useMemo(
    () => [
      { id: "centered", name: "Centralizado" },
      { id: "split", name: "Dividido" },
      { id: "fullwidth", name: "Largura total" },
    ],
    []
  );

  const galleryLayoutOptions = useMemo(
    () => [
      { id: "grid", name: "Grade" },
      { id: "masonry", name: "Masonry" },
      { id: "carousel", name: "Carrossel" },
    ],
    []
  );

  const galleryColumnsOptions = useMemo(
    () => [
      { id: "2", name: "2 colunas" },
      { id: "3", name: "3 colunas" },
      { id: "4", name: "4 colunas" },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Conteúdo</h3>
        <p className="text-sm text-muted-foreground">
          Configure os textos e imagens de cada seção
        </p>
      </div>

      <Accordion type="multiple" className="space-y-4" defaultValue={["hero", "gallery"]}>
        {/* Hero Settings */}
        <AccordionItem
          value="hero"
          className="rounded-lg border border-border/70 px-4"
        >
          <AccordionTrigger className="py-4 hover:no-underline">
            <span className="font-medium">Hero</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
            <ControlledSelect
              control={control}
              name="hero.layout"
              label="Layout do hero"
              placeholder="Selecione o layout"
              options={heroLayoutOptions}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <ControlledInput
                control={control}
                name="hero.badgeText"
                label="Texto do badge"
                placeholder="Ex: Catálogo ativo"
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

            <div className="grid gap-4 sm:grid-cols-2">
              <ControlledInput
                control={control}
                name="hero.ctaText"
                label="Texto do botão principal"
                placeholder="Ex: Solicitar orçamento"
              />
              <ControlledInput
                control={control}
                name="hero.ctaSecondaryText"
                label="Texto do botão secundário"
                placeholder="Ex: Ver trabalhos"
              />
            </div>

            <div className="space-y-3">
              <ControlledSwitch
                control={control}
                name="hero.showAvatar"
                label="Mostrar avatar"
                description="Exibe sua foto de perfil no hero"
              />
              <ControlledSwitch
                control={control}
                name="hero.showRating"
                label="Mostrar avaliação"
                description="Exibe a média de avaliações dos clientes"
              />
              <ControlledSwitch
                control={control}
                name="hero.showBadge"
                label="Mostrar badge"
                description="Exibe um badge de destaque no hero"
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Gallery Settings */}
        <AccordionItem
          value="gallery"
          className="rounded-lg border border-border/70 px-4"
        >
          <AccordionTrigger className="py-4 hover:no-underline">
            <span className="font-medium">Galeria</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
            <ControlledImages
              control={control}
              name="workImages"
              label="Imagens do portfólio"
              placeholder="Adicione imagens dos seus trabalhos"
              multiple
              limit={16}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <ControlledSelect
                control={control}
                name="gallery.layout"
                label="Layout da galeria"
                placeholder="Selecione o layout"
                options={galleryLayoutOptions}
              />
              <ControlledSelect
                control={control}
                name="gallery.columns"
                label="Colunas"
                placeholder="Selecione"
                options={galleryColumnsOptions}
              />
            </div>

            <ControlledSwitch
              control={control}
              name="gallery.showCaptions"
              label="Mostrar legendas"
              description="Exibe legendas nas imagens da galeria"
            />
          </AccordionContent>
        </AccordionItem>

        {/* CTA Settings */}
        <AccordionItem
          value="cta"
          className="rounded-lg border border-border/70 px-4"
        >
          <AccordionTrigger className="py-4 hover:no-underline">
            <span className="font-medium">Chamada para Ação (CTA)</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
            <ControlledSwitch
              control={control}
              name="cta.enabled"
              label="Ativar seção CTA"
              description="Exibe uma seção de destaque para conversão"
            />

            <ControlledInput
              control={control}
              name="cta.title"
              label="Título"
              placeholder="Ex: Pronto para sua próxima tattoo?"
            />

            <ControlledTextArea
              control={control}
              name="cta.description"
              label="Descrição"
              placeholder="Ex: Entre em contato e vamos transformar sua ideia em arte."
            />

            <ControlledInput
              control={control}
              name="cta.buttonText"
              label="Texto do botão"
              placeholder="Ex: Solicitar orçamento"
            />

            <ControlledSwitch
              control={control}
              name="cta.showWhatsapp"
              label="Mostrar botão do WhatsApp"
              description="Exibe um botão flutuante do WhatsApp"
            />
          </AccordionContent>
        </AccordionItem>

        {/* Social Links */}
        <AccordionItem
          value="social"
          className="rounded-lg border border-border/70 px-4"
        >
          <AccordionTrigger className="py-4 hover:no-underline">
            <span className="font-medium">Redes Sociais</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

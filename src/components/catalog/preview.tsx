import { Service } from "@/utils/services";
import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { WorkImagesGrid } from "./grid-images";
import { Header } from "./header";
import { LocalizationSection } from "./localization";
import { CatalogPromotionPreview, PromotionsSection } from "./promotions";
import { ServicesSection } from "./services";
import { StudioSection } from "./studio";

export interface CatalogPagePreviewData {
  slug: string;
  studioName: string;
  studioPhone: string;
  address: string;
  ownerName: string;
  ownerImageUrl: string | null;
  about: string | null;
  services: Service[];
  workImages: string[];
  promotions?: CatalogPromotionPreview[];
  previewMode?: boolean;
}

export function CatalogPreview({
  slug,
  studioName,
  studioPhone,
  address,
  ownerName,
  ownerImageUrl,
  about,
  services,
  workImages,
  promotions = [],
  previewMode = false,
}: CatalogPagePreviewData) {
  const whatsappPhone = studioPhone?.replace(/\D/g, "") || "";
  const hasWhatsapp = whatsappPhone.length > 0;

  return (
    <div className="relative space-y-6 pb-24">
      {previewMode && (
        <div className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary">
          Preview do catálogo público. Esta visualização acompanha os dados
          atuais do formulário.
        </div>
      )}

      <Header
        ownerName={ownerName}
        ownerImageUrl={ownerImageUrl}
        studioName={studioName}
        address={address}
      />

      <StudioSection about={about} />

      <ServicesSection
        services={services}
        slug={slug}
        previewMode={previewMode}
      />

      <PromotionsSection promotions={promotions} />

      <section className="space-y-3 rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
        <h2 className="font-(family-name:--font-unbounded) text-lg text-primary">
          Portfólio
        </h2>
        <WorkImagesGrid
          images={workImages}
          emptyMessage="Nenhum trabalho foi adicionado ainda."
        />
      </section>

      {hasWhatsapp && (
        <Link
          href={`https://wa.me/${whatsappPhone}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-4 right-4 z-40 md:bottom-6 md:right-6"
          aria-label="Entrar em contato pelo WhatsApp"
        >
          <div className="group flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500 px-4 py-3 text-white shadow-lg shadow-emerald-900/30 transition-all hover:bg-emerald-600 hover:shadow-emerald-900/40">
            <MessageCircleIcon className="size-5" />
            <span className="hidden text-sm font-medium sm:inline">
              Falar no WhatsApp
            </span>
          </div>
        </Link>
      )}
      <LocalizationSection
        studioName={studioName}
        address={address}
        previewMode={previewMode}
      />
    </div>
  );
}

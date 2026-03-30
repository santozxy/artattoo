import { Service } from "@/utils/services";
import { ArtistStyle } from "@/utils/styles";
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
  slogan: string | null;
  styles: ArtistStyle[];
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
  slogan,
  styles,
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
    <div className="relative space-y-8 pb-24 sm:space-y-10">
      {previewMode && (
        <div className="rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary shadow-sm">
          Preview do catálogo público. Esta visualização acompanha os dados
          atuais do formulário.
        </div>
      )}

      <div className="animate-in fade-in-20 slide-in-from-top-4 duration-700">
        <Header
          ownerName={ownerName}
          ownerImageUrl={ownerImageUrl}
          studioName={studioName}
          slogan={slogan}
          styles={styles}
        />
      </div>

      <div className="animate-in fade-in-20 slide-in-from-bottom-4 duration-700">
        <StudioSection about={about} />
      </div>

      <div className="animate-in fade-in-20 slide-in-from-bottom-4 duration-700 delay-150">
        <ServicesSection
          services={services}
          slug={slug}
          previewMode={previewMode}
        />
      </div>

      <div className="animate-in fade-in-20 slide-in-from-bottom-4 duration-700 delay-300">
        <PromotionsSection promotions={promotions} />
      </div>

      <section className="space-y-3 rounded-3xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-(family-name:--font-unbounded) text-lg uppercase tracking-[0.12em] text-primary sm:text-xl">
            Galeria
          </h2>
          <span className="rounded-full border border-border/70 bg-background/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Portfólio
          </span>
        </div>

        <p className="text-sm text-muted-foreground">
          Um mosaico vivo das peças, com cortes e composições que destacam o
          estilo do estúdio.
        </p>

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
          <div className="group flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-500 px-4 py-3 text-white shadow-lg shadow-emerald-900/30 transition-all hover:scale-105 hover:bg-emerald-600 hover:shadow-emerald-900/40">
            <MessageCircleIcon className="size-5" />
            <span className="hidden text-sm font-medium sm:inline">
              Falar no WhatsApp
            </span>
          </div>
        </Link>
      )}

      <div className="animate-in fade-in-20 slide-in-from-bottom-4 duration-700 delay-500">
        <LocalizationSection
          studioName={studioName}
          address={address}
          previewMode={previewMode}
        />
      </div>
    </div>
  );
}

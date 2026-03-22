import { ProfessionalOption } from "@/domains/professionals/types";
import { Service } from "@/utils/services";
import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { CompanySection } from "./company";
import { Header } from "./header";
import { LocalizationSection } from "./localization";
import { ProfessionalsSection } from "./professionals";
import { ServicesSection } from "./services";

export interface CatalogPagePreviewData {
  slug: string;
  companyName: string;
  companyPhone: string;
  address: string;
  ownerName: string;
  ownerImageUrl: string | null;
  about: string | null;
  services: Service[];
  professionals: ProfessionalOption[];
  previewMode?: boolean;
}

export function CatalogPreview({
  slug,
  companyName,
  companyPhone,
  address,
  ownerName,
  ownerImageUrl,
  about,
  services,
  professionals,
  previewMode = false,
}: CatalogPagePreviewData) {
  const whatsappPhone = companyPhone?.replace(/\D/g, "") || "";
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
        companyName={companyName}
        address={address}
        services={services}
      />

      <CompanySection about={about} />

      <ServicesSection
        services={services}
        slug={slug}
        previewMode={previewMode}
      />

      <ProfessionalsSection professionals={professionals} />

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
      <LocalizationSection companyName={companyName} address={address} />
    </div>
  );
}

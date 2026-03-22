import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProfessionalOption } from "@/domains/professionals/types";
import { Service, serviceLabel } from "@/utils/services";
import { getUserInitials } from "@/utils/text";
import { MapPinIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { CompanySection } from "./company";
import { LocalizationSection } from "./localization";
import { ProfessionalsSection } from "./professionals";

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
        <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          Preview do catálogo público. Esta visualização acompanha os dados
          atuais do formulário.
        </div>
      )}

      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-linear-to-br from-primary/95 via-primary to-primary/85 p-6 text-primary-foreground shadow-xl sm:p-8">
        <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15" />
        <div className="absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-white/10" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-linear-to-l from-white/10 to-transparent" />

        <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-primary-foreground/95">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Catálogo ativo
            </div>

            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20 border-2 border-white/20">
                {ownerImageUrl ? (
                  <AvatarImage src={ownerImageUrl} alt={companyName} />
                ) : null}
                <AvatarFallback className="bg-white/20 text-primary-foreground">
                  {getUserInitials(ownerName || companyName)}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-2xl font-bold capitalize sm:text-3xl font-(family-name:--font-unbounded) text-primary">
                  {companyName}
                </h1>
                <p className="mt-1 flex items-start gap-1.5 text-sm text-primary-foreground/90">
                  <MapPinIcon className="mt-0.5 size-4 shrink-0" />
                  {address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {services.length > 0 ? (
                services.map((service) => (
                  <Badge
                    key={service}
                    className="border-white/35 bg-white/15 text-primary-foreground"
                  >
                    {serviceLabel[service] || service}
                  </Badge>
                ))
              ) : (
                <Badge className="border-white/35 bg-white/15 text-primary-foreground">
                  Sem serviços cadastrados
                </Badge>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-wide text-primary-foreground/75">
              Ações rápidas
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row lg:flex-col">
              <Link
                href={`/` + slug + `/budget`}
                target={previewMode ? "_blank" : undefined}
                rel={previewMode ? "noreferrer" : undefined}
                className="w-full"
              >
                <Button variant="secondary" className="w-full">
                  Solicitar orçamento
                </Button>
              </Link>

              {hasWhatsapp ? (
                <Link
                  href={`https://wa.me/${whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  <Button variant="secondary" className="w-full gap-2">
                    <MessageCircleIcon className="size-4" />
                    WhatsApp
                  </Button>
                </Link>
              ) : (
                <Button variant="secondary" className="w-full" disabled>
                  WhatsApp indisponível
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <CompanySection about={about} />
        <LocalizationSection companyName={companyName} address={address} />
      </div>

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
    </div>
  );
}

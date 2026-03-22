import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUserInitials } from "@/utils/text";
import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { WorkImagesGrid } from "./grid-images";

export interface CatalogProfessionalPreviewItem {
  id: string;
  name: string;
  bio: string | null;
  imageUrl: string | null;
  services: string[];
  workImages: string[];
}

export interface CatalogPagePreviewData {
  slug: string;
  companyName: string;
  companyPhone: string;
  address: string;
  ownerName: string;
  ownerImageUrl: string | null;
  about: string | null;
  services: string[];
  professionals: CatalogProfessionalPreviewItem[];
  previewMode?: boolean;
}

export function CatalogPagePreview({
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
  const uniqueServices = Array.from(new Set(services.filter(Boolean)));
  const whatsappPhone = companyPhone?.replace(/\D/g, "") || "";

  return (
    <div className="space-y-6">
      {previewMode && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          Preview do catalogo publico. Esta visualizacao acompanha os dados
          atuais do formulario.
        </div>
      )}

      <section className="relative overflow-hidden rounded-2xl border border-border/60 bg-linear-to-br from-primary/95 via-primary to-primary/85 p-5 text-primary-foreground shadow-xl">
        <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15" />
        <div className="absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-white/10" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
              <h1 className="text-2xl font-bold capitalize">{companyName}</h1>
              <p className="mt-1 text-sm text-primary-foreground/90">
                {address}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {uniqueServices.length > 0 ? (
                  uniqueServices.map((service) => (
                    <Badge
                      key={service}
                      className="border-white/35 bg-white/15 text-primary-foreground"
                    >
                      {service}
                    </Badge>
                  ))
                ) : (
                  <Badge className="border-white/35 bg-white/15 text-primary-foreground">
                    Sem servicos cadastrados
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/` + slug + `/budget`}
              target={previewMode ? "_blank" : undefined}
              rel={previewMode ? "noreferrer" : undefined}
            >
              <Button variant="secondary" className="w-full sm:w-auto">
                Solicitar orcamento
              </Button>
            </Link>

            <Link
              href={`https://wa.me/${whatsappPhone}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="secondary" className="w-full gap-2 sm:w-auto">
                <MessageCircleIcon className="size-4" />
                WhatsApp
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle>Sobre a empresa</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-line text-sm text-muted-foreground">
            {about?.trim() ||
              "Adicione uma descricao para apresentar o seu estudio no catalogo publico."}
          </p>
        </CardContent>
      </Card>
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle>Profissionais</CardTitle>
        </CardHeader>
        <CardContent>
          {professionals.length === 0 ? (
            <div className="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
              Nenhum profissional disponivel no momento.
            </div>
          ) : (
            <div className="space-y-5">
              {professionals.map((professional) => (
                <div
                  key={professional.id}
                  className="space-y-4 rounded-xl border border-border/60 p-4"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-14 w-14 border border-border/70">
                      {professional.imageUrl ? (
                        <AvatarImage
                          src={professional.imageUrl}
                          alt={professional.name}
                        />
                      ) : null}
                      <AvatarFallback>
                        {getUserInitials(professional.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">
                        {professional.name}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {professional.bio ||
                          "Este profissional ainda nao adicionou uma bio."}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {professional.services.length > 0 ? (
                          professional.services.map((service) => (
                            <Badge
                              key={`${professional.id}-${service}`}
                              variant="secondary"
                            >
                              {service}
                            </Badge>
                          ))
                        ) : (
                          <Badge variant="outline">
                            Sem servicos informados
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <WorkImagesGrid
                    images={professional.workImages}
                    emptyMessage="Nenhum trabalho deste profissional foi adicionado ainda."
                  />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

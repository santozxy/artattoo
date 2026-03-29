import Micropigmentation from "@/assets/micropigmentation.png";
import Piercing from "@/assets/piercing.png";
import Removal from "@/assets/removal.png";
import Tattoo from "@/assets/tattoo.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Service, serviceLabel } from "@/utils/services";
import Image from "next/image";
import Link from "next/link";

interface ServicesSectionProps {
  services: Service[];
  slug: string;
  previewMode?: boolean;
}

const serviceDescriptions: Record<Service, string> = {
  [Service.tattoo]:
    "Projetos autorais e personalizados, com foco em estilo, traço e acabamento impecável.",
  [Service.piercing]:
    "Aplicação com técnica segura, orientação de cuidados e acompanhamento pós-procedimento.",
  [Service.micropigmentation]:
    "Procedimentos de harmonização com desenho técnico, naturalidade e precisão.",
  [Service.removal]:
    "Avaliação e remoção progressiva com protocolo adequado para cada tipo de pele e pigmento.",
};

// Atualize os caminhos abaixo quando adicionar as imagens reais de cada serviço.
const serviceImages = {
  [Service.tattoo]: Tattoo,
  [Service.piercing]: Piercing,
  [Service.micropigmentation]: Micropigmentation,
  [Service.removal]: Removal,
};

export function ServicesSection({
  services,
  slug,
  previewMode,
}: ServicesSectionProps) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-(family-name:--font-unbounded) text-primary">
          Serviços
        </CardTitle>
        <Link
          href={`/` + slug + `/budget`}
          target={previewMode ? "_blank" : undefined}
          rel={previewMode ? "noreferrer" : undefined}
        >
          <Button>Solicitar orçamento</Button>
        </Link>
      </CardHeader>
      <CardContent>
        {services.length === 0 ? (
          <div className="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
            Nenhum serviço informado no momento.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => {
              const imageUrl = serviceImages[service];

              return (
                <article
                  key={service}
                  className="grid overflow-hidden rounded-2xl border border-primary/25 bg-card/60 md:grid-cols-[240px_1fr]"
                >
                  <div className="relative h-44 md:h-full">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={`Imagem representativa de ${serviceLabel[service]}`}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-muted/40 px-4 text-center text-xs text-muted-foreground">
                        Adicione a imagem representativa de{" "}
                        {serviceLabel[service]}
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="text-base font-semibold text-primary sm:text-lg">
                      {serviceLabel[service]}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {serviceDescriptions[service]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

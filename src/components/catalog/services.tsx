import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Service, serviceLabel } from "@/utils/services";
import Image from "next/image";
import Tattoo from "@/assets/tattoo.png";
import Piercing from "@/assets/piercing.png";
import Micropigmentation from "@/assets/micropigmentation.png";
import Removal from "@/assets/removal.png";

interface ServicesSectionProps {
  services: Service[];
}

const serviceDescriptions: Record<Service, string> = {
  [Service.tattoo]:
    "Projetos autorais e personalizados, com foco em estilo, traço e acabamento profissional.",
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

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle>Serviços</CardTitle>
      </CardHeader>
      <CardContent>
        {services.length === 0 ? (
          <div className="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
            Nenhum serviço informado no momento.
          </div>
        ) : (
          <div className="space-y-4">
            {services.map((service) => {
              const imageUrl = serviceImages[service];

              return (
                <article
                  key={service}
                  className="grid overflow-hidden rounded-2xl border border-border/60 bg-card/60 md:grid-cols-[240px_1fr]"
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
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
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

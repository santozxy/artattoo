"use client";

import Micropigmentation from "@/assets/micropigmentation.png";
import Piercing from "@/assets/piercing.png";
import Removal from "@/assets/removal.png";
import Tattoo from "@/assets/tattoo.png";
import { Button } from "@/components/ui/button";
import { Service, serviceLabel } from "@/utils/services";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ServicesSectionProps {
  services: Service[];
  slug: string;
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

const serviceImages = {
  [Service.tattoo]: Tattoo,
  [Service.piercing]: Piercing,
  [Service.micropigmentation]: Micropigmentation,
  [Service.removal]: Removal,
};

export function ServicesSection({ services, slug }: ServicesSectionProps) {
  if (!services || services.length === 0) {
    return null;
  }

  return (
    <section
      id="services"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-primary" />
          <h2 className="font-(family-name:--font-unbounded) text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
            Serviços
          </h2>
        </div>

        <Button
          asChild
          variant="outline"
          className="border-primary/30 bg-background/95 text-foreground shadow-sm hover:border-primary/50 hover:bg-primary/10 hover:text-primary dark:bg-card/60"
        >
          <Link href={`/${slug}/budget`}>
            Solicitar orçamento
            <ArrowRightIcon className="ml-2 size-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => {
          const imageUrl = serviceImages[service];

          return (
            <article
              key={service}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="grid md:grid-cols-[180px_1fr]">
                <div className="relative h-48 md:h-full">
                  {imageUrl && (
                    <Image
                      src={imageUrl}
                      alt={`Imagem representativa de ${serviceLabel[service]}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent md:bg-linear-to-r" />
                </div>

                <div className="p-6">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-primary mb-3">
                    Serviço
                  </span>
                  <h3 className="font-(family-name:--font-unbounded) text-lg font-bold uppercase tracking-tight text-foreground">
                    {serviceLabel[service]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {serviceDescriptions[service]}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

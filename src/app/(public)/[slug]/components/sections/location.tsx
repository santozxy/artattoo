"use client";

import { Button } from "@/components/ui/button";
import { ExternalLinkIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";

interface LocationSectionProps {
  studioName: string;
  address: string;
}

export function LocationSection({ studioName, address }: LocationSectionProps) {
  const mapsQuery = encodeURIComponent(address || studioName);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <section
      id="location"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px w-8 bg-primary" />
        <h2 className="font-(family-name:--font-unbounded) text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
          Localização
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="relative">
          <iframe
            title={`Mapa de localização de ${studioName}`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full sm:h-80"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 border-t border-border/50">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <MapPinIcon className="size-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">{studioName}</p>
              <p className="text-sm text-muted-foreground">{address}</p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-primary/30 bg-background/95 text-foreground shadow-sm hover:border-primary/50 hover:bg-primary/10 hover:text-primary dark:bg-card/60"
          >
            <Link href={mapsUrl} target="_blank" rel="noreferrer">
              Abrir no Maps
              <ExternalLinkIcon className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

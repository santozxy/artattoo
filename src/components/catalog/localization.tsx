import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

interface LocalizationSectionProps {
  studioName: string;
  address: string;
  previewMode?: boolean;
}

export function LocalizationSection({
  studioName,
  address,
  previewMode = false,
}: LocalizationSectionProps) {
  const mapsQuery = encodeURIComponent(address || studioName);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  return (
    <Card className="border-border/70 bg-card/90 text-foreground shadow-sm backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-(family-name:--font-unbounded) text-primary text-lg uppercase tracking-[0.12em] sm:text-xl">
          LOCALIZAÇÃO
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="overflow-hidden rounded-2xl border border-border/70">
          {previewMode ? (
            <div className="flex h-64 w-full items-center justify-center bg-muted/40 px-4 text-center text-sm text-muted-foreground sm:h-72">
              Mapa desativado no preview para melhorar a performance.
            </div>
          ) : (
            <iframe
              title={`Mapa de localização de ${studioName}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full sm:h-72"
            />
          )}
        </div>

        <Link
          href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex"
        >
          <Button variant="outline" className="border-border bg-background/60 text-foreground hover:bg-background">
            Abrir no Google Maps
            <ExternalLinkIcon className="size-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
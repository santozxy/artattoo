import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

interface LocalizationSectionProps {
  companyName: string;
  address: string;
}

export function LocalizationSection({
  companyName,
  address,
}: LocalizationSectionProps) {
  const mapsQuery = encodeURIComponent(address || companyName);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle className="font-(family-name:--font-unbounded) text-primary text-lg">
          Localização
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="overflow-hidden rounded-xl border border-border/60">
          <iframe
            title={`Mapa de localização de ${companyName}`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full sm:h-72"
          />
        </div>

        <Link
          href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex"
        >
          <Button
            variant="outline"
          >
            Abrir no Google Maps
            <ExternalLinkIcon className="size-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
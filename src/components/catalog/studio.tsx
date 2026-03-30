import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StudioSectionProps {
  about: string | null;
}

export function StudioSection({ about }: StudioSectionProps) {
  return (
    <Card className="overflow-hidden border-border/70 bg-card/90 text-foreground shadow-sm backdrop-blur-sm">
      <CardHeader className="relative pb-3">
        <div className="pointer-events-none absolute right-6 top-4 h-14 w-14 rounded-full bg-primary/25 blur-2xl" />
        <CardTitle className="relative font-(family-name:--font-unbounded) text-lg uppercase tracking-[0.12em] text-primary sm:text-xl">
          SOBRE
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
          {about?.trim() ||
            "Adicione uma descrição para apresentar o seu estúdio no catálogo público."}
        </p>
      </CardContent>
    </Card>
  );
}
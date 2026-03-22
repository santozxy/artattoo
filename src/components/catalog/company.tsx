import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CompanySectionProps {
  about: string | null;
}

export function CompanySection({ about }: CompanySectionProps) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle className="font-(family-name:--font-unbounded) text-lg text-primary">
          Sobre a empresa
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line text-sm leading-6 text-muted-foreground">
          {about?.trim() ||
            "Adicione uma descrição para apresentar o seu estúdio no catálogo público."}
        </p>
      </CardContent>
    </Card>
  );
}
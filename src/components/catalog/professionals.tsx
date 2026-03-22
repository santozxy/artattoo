import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfessionalOption } from "@/domains/professionals/types";
import { serviceLabel } from "@/utils/services";
import { getFirstAndLastName, getUserInitials } from "@/utils/text";
import { WorkImagesGrid } from "./grid-images";

interface ProfessionalsSectionProps {
  professionals: ProfessionalOption[];
  primaryColor?: string;
  borderColor?: string;
}

export function ProfessionalsSection({
  professionals,
}: ProfessionalsSectionProps) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle className="font-(family-name:--font-unbounded) text-lg text-primary">
          Profissionais
        </CardTitle>
      </CardHeader>
      <CardContent>
        {professionals.length === 0 ? (
          <div className="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
            Nenhum profissional disponível no momento.
          </div>
        ) : (
          <div className="space-y-5">
            {professionals.map((professional) => (
              <div
                key={professional.id}
                className="space-y-4 rounded-2xl border p-4"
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
                      {getFirstAndLastName(professional.name)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {professional.bio ||
                        "Este profissional ainda não adicionou uma bio."}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {professional.services.length > 0 ? (
                        professional.services.map((service) => (
                          <Badge key={`${professional.id}-${service}`}>
                            {serviceLabel[service] || service}
                          </Badge>
                        ))
                      ) : (
                        <Badge variant="outline">Sem serviços informados</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <WorkImagesGrid
                  images={professional.catalog.workImages}
                  emptyMessage="Nenhum trabalho deste profissional foi adicionado ainda."
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock } from "lucide-react";
import Link from "next/link";

interface UnlockProCatalogProps {
  title: string;
  description: string;
}

function UnlockProCatalog({ title, description }: UnlockProCatalogProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-4 sm:p-5">
      <div className="pointer-events-none select-none space-y-4 blur-[2px] opacity-90">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-background/55 backdrop-blur-[2px]">
        <div className="mx-4 w-full max-w-lg rounded-lg border bg-background/95 p-5 text-center shadow">
          <p className="mb-3 flex items-center justify-center gap-2 text-base font-semibold">
            <Lock className="h-4 w-4 text-primary" />
            Recurso disponível no plano Pro
          </p>
          <p className="mb-4 text-sm text-muted-foreground">{description}</p>
          <Button asChild size="sm">
            <Link href="/upgrade">Fazer upgrade</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function UnlockProCatalogMainSection() {
  return (
    <UnlockProCatalog
      title="Seção Principal"
      description="Desbloqueie edição completa da seção principal do catálogo no plano Pro."
    />
  );
}

export function UnlockProCatalogSeo() {
  return (
    <UnlockProCatalog
      title="SEO"
      description="Desbloqueie as configurações de SEO do catálogo no plano Pro."
    />
  );
}

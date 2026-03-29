import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock } from "lucide-react";
import Link from "next/link";

export function UnlockProResume() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-4">
      <div className="pointer-events-none select-none space-y-4 blur-[2px] opacity-90">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Resumo Inteligente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-10/12" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-9/12" />
          </CardContent>
        </Card>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-background/55 backdrop-blur-[2px]">
        <div className="mx-4 w-full max-w-lg rounded-lg border bg-background/95 p-5 text-center shadow">
          <p className="mb-3 flex items-center justify-center gap-2 text-base font-semibold">
            <Lock className="h-4 w-4 text-primary" />
            Desbloqueie o Resumo Inteligente com o plano Pro
          </p>
          <p className="mb-4 text-sm text-muted-foreground">
            Receba análises automáticas com insights práticos e recomendações de
            ação para o seu negócio.
          </p>
          <Button asChild size="sm">
            <Link href="/upgrade">Fazer upgrade</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

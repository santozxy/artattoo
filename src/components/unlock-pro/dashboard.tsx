import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock } from "lucide-react";
import Link from "next/link";

export function UnlockProDashboard() {
  return (
    <div className="relative mt-4 overflow-hidden rounded-xl border bg-card p-4">
      <div className="pointer-events-none select-none space-y-4 blur-[3px] opacity-80">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Comparativo anual</CardTitle>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-52 w-full" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Distribuição mensal</CardTitle>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-52 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-background/55 backdrop-blur-[2px]">
        <div className="mx-4 w-full max-w-lg rounded-lg border bg-background/95 p-5 text-center shadow">
          <p className="mb-3 flex items-center justify-center gap-2 text-base font-semibold">
            <Lock className="h-4 w-4 text-primary" />
            Desbloqueie mais gráficos com o plano Pro
          </p>
          <p className="mb-4 text-sm text-muted-foreground">
            Tenha acesso a comparativos anuais e análises avançadas para tomar
            decisões mais estratégicas no seu estúdio.
          </p>
          <Button asChild size="sm">
            <Link href="/upgrade">Fazer upgrade</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

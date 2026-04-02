import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock } from "lucide-react";
import Link from "next/link";

export function UnlockProExpenses() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-4 sm:p-6">
      <div className="pointer-events-none select-none space-y-6 blur-[2px] opacity-90">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-5 w-72" />
          <Skeleton className="h-10 w-36" />
        </div>

        <div className="flex gap-2 items-center">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-28" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-28" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-28" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2">
                <CardTitle>Despesas</CardTitle>
                <Skeleton className="h-4 w-56" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-5 gap-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
            <Skeleton className="h-10 w-full" />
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
            Desbloqueie o módulo de despesas no plano Pro
          </p>
          <p className="mb-4 text-sm text-muted-foreground">
            Registre e acompanhe seus custos para ter uma visão completa da
            saúde financeira do estúdio.
          </p>
          <Button asChild size="sm">
            <Link href="/upgrade">Fazer upgrade</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

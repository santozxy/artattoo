import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock, MessageCircle } from "lucide-react";
import Link from "next/link";

export function UnlockProWhatsapp() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-4">
      <div className="pointer-events-none select-none space-y-4 blur-[2px] opacity-90">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageCircle className="h-4 w-4" />
              Conexão do WhatsApp
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Automações de mensagens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-background/55 backdrop-blur-[2px]">
        <div className="mx-4 w-full max-w-lg rounded-lg border bg-background/95 p-5 text-center shadow">
          <p className="mb-3 flex items-center justify-center gap-2 text-base font-semibold">
            <Lock className="h-4 w-4 text-primary" />
            Desbloqueie o WhatsApp no plano Pro
          </p>
          <p className="mb-4 text-sm text-muted-foreground">
            Este recurso está disponível apenas para assinantes Pro.
          </p>
          <Button asChild size="sm">
            <Link href="/upgrade">Fazer upgrade</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
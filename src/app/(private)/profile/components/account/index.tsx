"use client";
import { User } from "@/domains/user/types";
import { ChangePassword } from "./change-password";
import { DeleteAccount } from "./delete";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function Account({ user }: { user: User }) {
  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
      <CardHeader className="flex flex-col gap-2">
        <h2 className="text-xl font-bold tracking-tight">
          Configurações de conta
        </h2>
        <p className="text-sm text-muted-foreground">
          Gerencie as configurações de segurança da sua conta.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <ChangePassword user={user} />
        <DeleteAccount user={user} />
      </CardContent>
    </Card>
  );
}

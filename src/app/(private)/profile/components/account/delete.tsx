"use client";
import { SecurityDialog } from "@/components/security-dialog/security-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { deleteAccount } from "@/domains/user/actions";
import { User } from "@/domains/user/types";
import { AlertTriangle, CheckCircle, Trash2, X } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";

export function DeleteAccount({ user }: { user: User }) {
  const [confirmed, setConfirmed] = useState(false);

  const hasActiveSubscription = user.subscription?.isSubscribed;

  const handleCancelAccount = async () => {
    if (confirmed && !hasActiveSubscription) {
      await deleteAccount(user.id, confirmed);
      signOut({ callbackUrl: "/login" });
    }
  };

  return (
    <Card className="p-6 bg-transparent">
      <h2 className="font-semibold  flex items-center gap-2">
        <Trash2 className="w-5 h-5 text-destructive" />
        Excluir Conta
      </h2>

      {hasActiveSubscription && (
        <Alert variant="destructive" className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <div>
            <AlertTitle>Atenção!</AlertTitle>
            <AlertDescription>
              Você possui uma assinatura ativa. Cancele sua assinatura antes de
              excluir sua conta.
            </AlertDescription>
          </div>
        </Alert>
      )}

      <p className="text-muted-foreground text-sm">
        Ao cancelar sua conta, todos os seus dados serão removidos
        permanentemente. Essa ação não pode ser desfeita.
      </p>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="confirm"
          checked={confirmed}
          onCheckedChange={(checked) => setConfirmed(checked === true)}
        />
        <label
          htmlFor="confirm"
          className="text-sm text-foreground cursor-pointer flex items-center gap-1"
        >
          <CheckCircle
            className={`w-4 h-4 ${
              confirmed ? "text-green-500" : "text-muted-foreground"
            }`}
          />
          Eu entendo que esta ação é irreversível.
        </label>
      </div>

      <SecurityDialog
        action={() => handleCancelAccount()}
        loadingTitle="Excluindo..."
        actionTitle="Excluir "
        actionVariant="destructive"
        confirmationText="EXCLUIR"
        messageAlert="Essa ação é irreversível! Todos os seus dados serão permanentemente excluídos e você não poderá recuperá-los."
        trigger={
          <Button
            disabled={!confirmed || hasActiveSubscription}
            variant={"destructive"}
            className="w-64 flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4 border border-destructive-foreground rounded-full" />
            <span>Excluir Conta</span>
          </Button>
        }
      />
    </Card>
  );
}

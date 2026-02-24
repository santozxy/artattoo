"use client";

import { updatePlan } from "@/domains/stripe/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SecurityDialog } from "../security-dialog/security-dialog";
import { Button, ButtonProps } from "../ui/button";

interface ButtonUpdateProps extends ButtonProps {
  priceId: string;
  password: string;
}

export default function ButtonUpdate({
  priceId,
  password,
  ...props
}: ButtonUpdateProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const updateSubscription = async () => {
    setLoading(true);
    try {
      await updatePlan(priceId);
      router.push("/success");
    } catch (error) {
      console.error("Erro ao atualizar assinatura:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <SecurityDialog
      action={updateSubscription}
      password={password}
      title="Atualizar assinatura"
      loadingTitle="Atualizando..."
      actionTitle="Atualizar"
      actionVariant="success"
      description="Tem certeza de que deseja atualizar sua assinatura?"
      trigger={
        <Button
          variant={"secondary"}
          className="w-full"
          loading={loading}
          loadingTitle="Atualizando..."
          disabled={loading}
          {...props}
        >
          Atualizar assinatura
        </Button>
      }
    />
  );
}

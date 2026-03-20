"use client";

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Button, ButtonProps } from "@/components/ui/button";
import { useCallback } from "react";
import { createCheckoutSession } from "@/domains/stripe/actions";

interface ButtonCheckoutProps extends ButtonProps {
  children: React.ReactNode;
  priceId: string;
}

export function ButtonCheckout({
  children,
  priceId,
  ...props
}: ButtonCheckoutProps) {
  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY! ?? ""
  );

  const fetchClientSecret = useCallback(async () => {
    try {
      const response = await createCheckoutSession(
        window.location.origin,
        priceId
      );
      if (!response?.secret) throw new Error("Client secret não recebido");

      return response.secret;
    } catch (error) {
      console.error("Erro ao obter client secret:", error);
      return "";
    }
  }, [priceId]);

  const options = { fetchClientSecret };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="w-full" {...props}>
          {children}
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-full flex flex-col">
        <SheetTitle />
        <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
          <EmbeddedCheckout className="h-full" />
        </EmbeddedCheckoutProvider>
      </SheetContent>
    </Sheet>
  );
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { CreditCard } from "lucide-react";
import Link from "next/link";

export function PaymentMethod() {
  return (
    <Card className="bg-transparent">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <CreditCard className="h-4 w-4 text-primary" />
          Método de Pagamento
        </CardTitle>
        <CardDescription className="text-sm">
          Atualize seu cartão de crédito
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="outline" className="w-full" asChild>
          <Link
            href={process.env.NEXT_PUBLIC_STRIPE_PORTAL_CLIENT!}
            target="_blank"
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Gerenciar pagamento
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

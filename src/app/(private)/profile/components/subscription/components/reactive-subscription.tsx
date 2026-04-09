import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function ReactiveSubscription() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Reativar Assinatura</CardTitle>
        <CardDescription className="text-sm">
          Volte a ter acesso aos recursos
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button className="w-full" asChild>
          <Link href="/upgrade">
            <Sparkles className="mr-2 h-4 w-4" />
            Ver planos
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

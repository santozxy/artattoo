import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-8 text-center">
        <div className="mx-auto h-24 w-24">
          <div className="bg-primary/10 text-primary flex h-full w-full items-center justify-center rounded-full">
            <h1 className="text-4xl font-bold">404</h1>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-primary text-3xl font-bold">
            Página não encontrada
          </h1>
          <p className="text-muted-foreground text-lg">
            Desculpe, a página que você está procurando não existe ou foi
            removida.
          </p>
        </div>

        <div className="pt-4">
          <Link href="/">
            <Button className="w-full">Voltar tela inicial</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

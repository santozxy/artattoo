import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUser } from "@/domains/user/server";
import { Check, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { ButtonCheckout } from "./button-checkout";
import ButtonUpdate from "./button-update";

export async function CardsSubscriptions() {
  const user = await getUser();

  const updateBasic =
    user?.subscription.status === "active" &&
    user.subscription.plan !== "Rentz - Básico" &&
    user.subscription.plan !== "Teste";

  const updatePro =
    user?.subscription.status === "active" &&
    user.subscription.plan !== "Rentz - Pro" &&
    user.subscription.plan !== "Teste";

  const activePro =
    user?.subscription.status === "active" &&
    user.subscription.plan === "Rentz - Pro";

  const activeBasic =
    user?.subscription.status === "active" &&
    user.subscription.plan === "Rentz - Básico";

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="p-6 w-full text-center">
        <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">
          Desbloqueie Todos os Recursos
        </h2>
        <p className="text-muted-foreground mb-6">
          Assine agora para continuar aproveitando todos os recursos do
          Rentz.
        </p>
      </div>
      {/* Ajustando a grade para ser responsiva */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 ${
          user?.subscription.isTrial && "2xl:grid-cols-3"
        } gap-6`}
      >
        {user?.subscription.isTrial && (
          <Card className="bg-sidebar min-w-96 shadow-lg flex flex-col h-full">
            <CardHeader className="text-center">
              <CardTitle className="text-lg font-medium">Gratuito</CardTitle>
              <div className="mt-2">
                <span className="text-3xl font-bold">R$ 0,00</span>
                <span className="text-muted-foreground">/10 dias</span>
              </div>
              <CardDescription>Para profissionais autônomos</CardDescription>
            </CardHeader>
            <CardContent className="grow">
              <div className="space-y-3 text-left">
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Dashboard básico</span>
                </div>
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Até 100 clientes</span>
                </div>
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Até 50 serviços</span>
                </div>
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Reservas 100 por mês</span>
                </div>
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Painel em tempo real de reservas</span>
                </div>
                <div className="flex items-start">
                  <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                  <span>Link de reserva para clientes</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              {user?.subscription.isTrial && (
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-center cursor-default">
                  Assinatura ativa
                </Button>
              )}
            </CardFooter>
          </Card>
        )}

        {/* Básico */}
        <Card className="bg-sidebar min-w-96 shadow-lg flex flex-col h-full">
          <CardHeader className="text-center">
            <CardTitle className="text-lg font-medium">Básico</CardTitle>
            <div className="mt-2">
              <span className="text-3xl font-bold">R$ 39,90</span>
              <span className="text-muted-foreground">/mês</span>
            </div>
            <CardDescription>Para profissionais autônomos</CardDescription>
          </CardHeader>
          <CardContent className="grow">
            <div className="space-y-3 text-left">
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Dashboard básico</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 100 clientes</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 50 serviços</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span> Até 100 reservas por mês</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>1 Funcionário</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Painel em tempo real de reservas</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Link de reserva para clientes</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            {updateBasic && (
              <ButtonUpdate
                priceId={process.env.STRIPE_BASIC_PRICE_ID!}
                password={user.password}
              />
            )}

            {activeBasic && (
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700  cursor-default">
                Assinatura ativa
              </Button>
            )}

            {!user?.subscription.isSubscribed && (
              <ButtonCheckout
                priceId={process.env.STRIPE_BASIC_PRICE_ID!}
                className="w-full"
              >
                Começar Agora
              </ButtonCheckout>
            )}
          </CardFooter>
        </Card>

        {/* Profissional */}
        <Card className=" bg-sidebar shadow-lg flex flex-col h-full relative max-w-md">
          <div className="absolute top-3 left-3">
            <Badge variant="success" className="text-xs">
              Popular
            </Badge>
          </div>
          <CardHeader className="text-center">
            <CardTitle className="text-lg font-medium">Profissional</CardTitle>
            <div className="mt-2">
              <span className="text-3xl font-bold">R$ 79,90</span>
              <span className="text-muted-foreground">/mês</span>
            </div>
            <CardDescription>Para pequenas empresas</CardDescription>
          </CardHeader>
          <CardContent className="grow">
            <div className="space-y-3 text-left">
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Dashboard completo</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 300 clientes</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 100 serviços</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 300 reservas por mês</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Até 5 funcionários</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Painel em tempo real de reservas</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Link de reserva para clientes</span>
              </div>
              <div className="flex items-start">
                <Check className="h-4 w-4 text-primary mr-2 mt-1" />
                <span>Relatórios com IA</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            {updatePro && (
              <ButtonUpdate
                priceId={process.env.STRIPE_PROFESSIONAL_PRICE_ID!}
                password={user.password}
              />
            )}
            {activePro && (
              <Button className="w-full hover:bg-emerald-500 bg-emerald-600 cursor-default">
                Assinatura ativa
              </Button>
            )}

            {!user?.subscription.isSubscribed && (
              <ButtonCheckout
                priceId={process.env.STRIPE_PROFESSIONAL_PRICE_ID!}
                className="w-full"
              >
                Começar Agora
              </ButtonCheckout>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

import WhatsappIcon from "@/assets/whatsapp.svg";
import { Logo } from "@/components/logo";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getUserBySlugCompany } from "@/domains/user/server";
import { formatAddress } from "@/utils/location";
import { MapPinHouseIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CreatePublicBudget } from "./components/form/create-public-budget";

export default async function Home({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUserBySlugCompany(slug);
  const address =
    formatAddress(user?.company.address) || "Endereço não disponível";

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-background to-muted/30 p-4 shadow-md">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <span className="text-3xl font-bold text-muted-foreground">
              404
            </span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Página não encontrada
          </h1>
          <p className="text-muted-foreground max-w-sm">
            O link que você acessou não existe ou foi removido.
          </p>
        </div>
      </div>
    );
  }

  if (!user.subscription.isTrial && !user.subscription.isSubscribed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-background to-muted/30 p-4 shadow-md">
        <div className="text-center max-w-md space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-2">
            <span className="text-2xl">!</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Serviço indisponível
          </h1>
          <p className="text-muted-foreground">
            Esta empresa não possui uma assinatura ativa no momento. A
            agendamento está temporariamente indisponível.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-muted/40 via-background to-background">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container max-w-4xl mx-auto h-14 flex items-center justify-center">
          <Logo />
        </div>
      </header>

      <div className="container max-w-4xl mx-auto px-4 py-6 space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-primary via-primary to-primary/90 p-4 sm:p-6 shadow-xl shadow-primary/20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative flex flex-row gap-5 items-start sm:items-center">
            {user.imageUrl ? (
              <div className="relative">
                <Image
                  src={user.imageUrl || "/placeholder.svg"}
                  alt="Logo da empresa"
                  width={120}
                  height={120}
                  className="w-22 h-22 sm:w-28 sm:h-28 rounded-full object-cover shadow-lg"
                />
              </div>
            ) : (
              <Avatar className="w-24 h-24 sm:w-28 sm:h-28 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center ring-4 ring-white/20 text-3xl font-bold text-primary-foreground">
                {user.name.slice(0, 2).toUpperCase()}
              </Avatar>
            )}

            <div className="flex flex-col gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-foreground tracking-tight text-balance capitalize">
                {user.company.name}
              </h1>

              <div className="flex sm:flex-col gap-2">
                <Link
                  className=""
                  href={`https://www.google.com/maps/search/${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" size="sm" className="sm:w-full">
                    <MapPinHouseIcon className="size-5 text-primary" />
                    <span className="sm:flex hidden">
                      Veja nossa localização
                    </span>
                    <span className="sm:hidden flex">Localização</span>
                  </Button>
                </Link>
                <Link
                  className=""
                  href={`https://wa.me/${user.company.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" size="sm" className="sm:w-full">
                    <Image
                      src={WhatsappIcon}
                      className="sm:size-5 size-5"
                      alt="Botão WhatsApp"
                    />
                    <span className="sm:flex hidden">Entrar em contato</span>
                    <span className="sm:hidden flex">WhatsApp</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
          <CreatePublicBudget user={user} />
        </div>
      </div>
    </main>
  );
}

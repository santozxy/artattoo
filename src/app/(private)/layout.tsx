import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { ButtonLogout } from "@/components/sidebar/button-logout";
import { Header } from "@/components/sidebar/header";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getUser } from "@/domains/user/server";
import { Toaster } from "@/lib/toast/config";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  console.log("User in layout:", user);

  if (!user) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Sua sessão expirou.</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Por favor, faça login novamente para continuar acessando o
              sistema.
            </p>
          </CardContent>
          <CardFooter>
            <ButtonLogout showDialog={false} />
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!user?.active) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Conta desativada</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Sua conta foi desativada. Entre em contato com o suporte para mais
              informações.
            </p>
          </CardContent>
          <CardFooter>
            <ButtonLogout showDialog={false} />
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <Toaster />
      <SidebarInset className="border">
        <Header user={user} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

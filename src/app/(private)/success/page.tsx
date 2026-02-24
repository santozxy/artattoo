import { RedirectCard } from "@/components/ui/redirect-card";
import { getUser } from "@/domains/user/server";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deu certo!",
  description: "Página de confirmação de assinatura realizada com sucesso",
};

export default async function Success() {
  const user = await getUser();

  if (!user?.id) {
    redirect("/login");
  }

  return (
    <div className="fixed inset-0 bg-linear-to-br from-gray-900/80 to-black/80 backdrop-blur-sm z-40 flex items-center justify-center">
      <RedirectCard
        status="success"
        title="Assinatura realizada com sucesso!"
        description="Obrigado pela sua assinatura! Você agora tem acesso completo ao sistema. Aproveite todos os recursos disponíveis."
        redirect="/dashboard"
      />
    </div>
  );
}

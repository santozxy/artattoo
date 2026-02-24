import { redirect } from "next/navigation";
import { getUser } from "@/domains/user/server";
import { RedirectCard } from "@/components/ui/redirect-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancelamento",
  description: "Página de confirmação de cancelamento de assinatura",
};

export default async function Cancel() {
  const user = await getUser();

  if (!user?.id) {
    redirect("/login");
  }

  return (
    <div className="fixed inset-0 bg-linear-to-br from-gray-900/80 to-black/80 backdrop-blur-sm z-40 flex items-center justify-center">
      <RedirectCard
        status="success"
        title="Assinatura cancelada"
        description="Sua assinatura foi cancelada. Caso deseje continuar, por favor, faça uma nova assinatura."
        redirect="/dashboard"
      />
    </div>
  );
}

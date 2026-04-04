import { getUser } from "@/domains/user/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ReviewsList } from "./components/list";

export const metadata: Metadata = {
  title: "Avaliações",
  description: "Gerencie as avaliações recebidas dos seus clientes",
};

export default async function ReviewsPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <div className="flex items-center justify-between max-sm:gap-6">
        <p className="max-sm:text-center text-muted-foreground">
          Acompanhe as avaliações recebidas e exclua registros quando necessário.
        </p>
      </div>
      <ReviewsList studioId={user.studio.id} />
    </>
  );
}

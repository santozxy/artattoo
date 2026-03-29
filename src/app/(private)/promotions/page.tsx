import { SheetForm } from "@/components/form/containers/sheet-form";
import { getUser } from "@/domains/user/server";
import { redirect } from "next/navigation";
import { CreatePromotion } from "./components/form/create";
import { PromotionsList } from "./components/list";

export default async function PromotionsPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <div className="flex items-center justify-between max-sm:gap-6">
        <p className="max-sm:text-center text-muted-foreground">
          Crie e gerencie promoções exibidas no seu catálogo público.
        </p>
        <SheetForm
          title="Adicionar promoção"
          description="Cadastre uma nova promoção para aparecer no seu catálogo"
          formComponent={CreatePromotion}
          formProps={{ studioId: user.studio.id }}
        />
      </div>

      <PromotionsList studioId={user.studio.id} />
    </>
  );
}

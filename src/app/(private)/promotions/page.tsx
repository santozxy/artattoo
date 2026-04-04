import { SheetForm } from "@/components/form/containers/sheet-form";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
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
        <div className="block sm:hidden">
          <SheetForm
            title="Adicionar promoção"
            description="Cadastre uma nova promoção para aparecer no seu catálogo"
            formComponent={CreatePromotion}
            formProps={{ studioId: user.studio.id }}
            customButton={<FloatingActionButton />}
          />
        </div>
        <div className="hidden sm:block">
          <SheetForm
            title="Adicionar promoção"
            description="Cadastre uma nova promoção para aparecer no seu catálogo"
            formComponent={CreatePromotion}
            formProps={{ studioId: user.studio.id }}
          />
        </div>
      </div>
      <PromotionsList studioId={user.studio.id} />
    </>
  );
}

import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { differenceInDays } from "date-fns";
import { User } from "../user/types";
import { CustomSubscriptionItem, UpdateSubscriptionProps } from "./types";
import { revalidatePath } from "next/cache";

export async function updateSubscription({
  userId,
  subscription,
  product,
  price,
}: UpdateSubscriptionProps) {
  try {
    const item = subscription.items.data[0] as CustomSubscriptionItem;
    await db
      .collection(Collections.users)
      .doc(userId)
      .update({
        subscription: {
          isTrial: false,
          isSubscribed: subscription.status === "active",
          status: subscription.status,
          plan: product.name,
          price: price,
          nextCharge: item.current_period_end ?? null,
          start: item.current_period_start ?? null,
          id: subscription.id,
          cycle: "Mensal",
        },
      });
  } catch (error) {
    console.error("Erro ao atualizar assinatura:", error);
    throw new Error("Erro ao atualizar assinatura");
  }
}

export async function validateIsTrial(user: User | null | undefined) {
  if (!user) return null;
  try {
    const isTrial = user?.subscription?.isTrial;
    if (isTrial) {
      const differece = differenceInDays(new Date(), new Date(user.createdAt));
      console.log("Tempo da versão trials:", 10 - differece);
      if (differece > 10) {
        db.collection(Collections.users)
          .doc(user.id)
          .update({ "subscription.isTrial": false });
        revalidatePath("(private)", "layout");
      }
    }
  } catch (error) {
    console.log("Erro ao validar trial:", error);
    throw new Error("Erro ao validar trial");
  }
}

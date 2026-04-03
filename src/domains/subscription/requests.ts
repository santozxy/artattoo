import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { differenceInDays } from "date-fns";
import { revalidatePath } from "next/cache";
import { PLAN_LIMITS } from "../limits/types";
import { User } from "../user/types";
import { CustomSubscriptionItem, UpdateSubscriptionProps } from "./types";

export async function updateSubscriptionForStudioUsers(
  userId: string,
  updates: Record<string, unknown>,
) {
  const ownerRef = db.collection(Collections.users).doc(userId);
  const ownerDoc = await ownerRef.get();

  if (!ownerDoc.exists) {
    return;
  }

  const ownerData = ownerDoc.data();
  const studioId =
    (ownerData?.studio as { id?: string } | undefined)?.id || userId;
  const usersSnapshot = await db
    .collection(Collections.users)
    .where("studio.id", "==", studioId)
    .get();

  const batch = db.batch();

  usersSnapshot.docs.forEach((docItem) => {
    batch.update(docItem.ref, updates);
  });

  if (!usersSnapshot.empty) {
    await batch.commit();
  }
}

export async function updateSubscription({
  userId,
  subscription,
  product,
  price,
}: UpdateSubscriptionProps) {
  try {
    const item = subscription.items.data[0] as CustomSubscriptionItem;
    const isPro = product.name.includes("Pro");
    const limits = isPro ? PLAN_LIMITS.pro : PLAN_LIMITS.basic;

    await updateSubscriptionForStudioUsers(userId, {
      "subscription.isTrial": false,
      "subscription.isPro": isPro,
      "subscription.isSubscribed": subscription.status === "active",
      "subscription.status": subscription.status,
      "subscription.plan": product.name,
      "subscription.price": price,
      "subscription.nextCharge": item.current_period_end ?? null,
      "subscription.start": item.current_period_start ?? null,
      "subscription.id": subscription.id,
      "subscription.cycle": "Mensal",
      "subscription.limits": limits,
      "subscription.updatedAt": new Date(),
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
      console.log("Tempo da versão trials:", 15 - differece);
      if (differece > 15) {
        await updateSubscriptionForStudioUsers(user.id, {
          "subscription.isTrial": false,
        });

        revalidatePath("(private)", "layout");
      }
    }
  } catch (error) {
    console.log("Erro ao validar trial:", error);
    throw new Error("Erro ao validar trial");
  }
}

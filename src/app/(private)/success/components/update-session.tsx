"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { db } from "@/lib/firebase/firebase";
import { Collections } from "@/lib/firebase/collections";
import { doc, getDoc } from "firebase/firestore";
import { Session } from "next-auth";

export function UpdateSession({ data }: { data: Session }) {
  const { update } = useSession();
  const [isUpdated, setIsUpdated] = useState(false);

  const updateSession = useCallback(async () => {
    if (!data?.user?.id || isUpdated) return;

    try {
      console.log("Atualizando sessão...");
      const userRef = doc(db, Collections.users, data.user.id);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        console.error("Usuário não encontrado");
        return;
      }

      const user = userDoc.data();
      await update({
        ...data.user,
        isSubscribed: user.isSubscribed,
        isTrial: user.isTrial,
      });

      setIsUpdated(true);
      console.log("Sessão atualizada com sucesso");
    } catch (error) {
      console.error("Erro ao atualizar sessão:", error);
    }
  }, [data.user, update, isUpdated]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateSession();
  }, [updateSession]);

  return null;
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { db } from "@/lib/firebase/firebase";
import { Collections } from "@/lib/firebase/collections";
import { doc, getDoc } from "firebase/firestore";
import { User } from "@/domains/user/types";

export function UpdateSession({ data }: { data: User }) {
  const { update } = useSession();
  const [isUpdated, setIsUpdated] = useState(false);

  const updateSession = useCallback(async () => {
    if (!data?.id || isUpdated) return;

    try {
      console.log("Atualizando sessão...");
      const companyRef = doc(db, Collections.users, data.id);
      const userDoc = await getDoc(companyRef);

      if (!userDoc.exists()) {
        console.error("Usuário não encontrado");
        return;
      }

      await update({
        ...data,
      });
      setIsUpdated(true);
      console.log("Sessão atualizada com sucesso");
    } catch (error) {
      console.error("Erro ao atualizar sessão:", error);
    }
  }, [data, isUpdated, update]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateSession();
  }, [updateSession]);

  return null;
}

import { db } from "@/lib/firebase/admin";
import { Collections, Documents } from "@/lib/firebase/collections";
import { WhatsappConfig } from "./types";

export async function getWhatsappConfig(userId: string) {
  const configDocRef = db
    .collection(Collections.users)
    .doc(userId)
    .collection(Collections.configurations)
    .doc(Documents.whatsapp);
  const configDocSnap = await configDocRef.get();
  const data = configDocSnap.data() as WhatsappConfig;
  return data;
}

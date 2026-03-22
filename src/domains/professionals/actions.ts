"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { Timestamp } from "firebase/firestore";
import { deleteImage, uploadImage } from "../storage/actions";
import { UpdateProfile } from "../user/types";

export async function updateProfileProfessional(
  data: UpdateProfile,
): Promise<ResponseServerAction> {
  const professional = await getUser();

  if (!professional) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    let newImage: { url: string } | null = null;
    const hasNewImage =
      data.imageUrl &&
      data.imageUrl !== professional.imageUrl &&
      data.imageUrl.startsWith("data:");

    if (hasNewImage) {
      newImage = await uploadImage({
        base64: data.imageUrl || "",
        folder: `professionals/${professional.id}`,
      });
    }

    if (newImage && professional.imageUrl) {
      await deleteImage(professional.imageUrl);
    }

    const imageUrl = hasNewImage
      ? newImage?.url
      : professional.imageUrl === data.imageUrl
        ? professional.imageUrl
        : null;

    await db
      .collection(Collections.users)
      .doc(professional.company.id)
      .collection(Collections.professionals)
      .doc(professional.id)
      .update({
        name: data.name,
        phone: data.phone,
        imageUrl: imageUrl,
        bio: data.bio,
        birthday: data.birthday,
        services: data.services,
        updatedAt: Timestamp.now().toMillis(),
      });

    return {
      status: StatusServer.success,
      message: "Perfil atualizado com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao salvar perfil:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao atualizar perfil",
    };
  }
}

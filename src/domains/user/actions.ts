"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { auth as authClient } from "@/lib/firebase/firebase";
import {
    FirebaseAuthError,
    handleFirebaseAuthError,
} from "@/lib/firebase/handle-firebase-auth-error";
import {
    DEFAULT_CATALOG_PRIMARY_COLOR,
    DEFAULT_CATALOG_THEME_MODE,
} from "@/utils/catalog";
import { createSlug } from "@/utils/text";
import { auth } from "firebase-admin";
import { signInWithEmailAndPassword } from "firebase/auth";
import { PLAN_LIMITS } from "../limits/types";
import { deleteImage, uploadImage } from "../storage/actions";
import { Role } from "./enums";
import { CreateUser, UpdateProfile, UpdateStudioData } from "./types";

export async function createUser(data: CreateUser) {
  try {
    const create = await auth().createUser({
      email: data.email,
      password: data.password,
    });

    const body = {
      ...data,
      role: Role.Admin,
      active: true,
      catalog: {
        theme: DEFAULT_CATALOG_THEME_MODE,
        workImages: [],
        primaryColor: DEFAULT_CATALOG_PRIMARY_COLOR,
        showReviewsSection: true,
      },
      studio: {
        ...data.studio,
        slug: createSlug(data.studio.name),
        slogan: data.studio?.slogan || null,
        styles: data.studio?.styles || [],
      },
      instance: `artattoo-${create.uid}`,
      whatsapp: {
        newAppointment: false,
        newBudgetCreated: false,
        budgetPriceDefined: false,
        updateAppointment: false,
        cancelAppointment: false,
        appointmentReview: true,
      },
      subscription: {
        isTrial: true,
        isPro: false,
        isSubscribed: false,
        status: "active",
        nextCharge: 0,
        price: 0,
        start: new Date(),
        plan: "Teste",
        cycle: "Modo teste",
        limits: PLAN_LIMITS.trial,
      },
      socialLinks: {
        instagram: null,
        facebook: null,
        tiktok: null,
        youtube: null,
        twitter: null,
      },
    };

    if (body.confirmPassword) {
      delete body.confirmPassword;
      delete (body as Partial<CreateUser>).password;
    }
    await db
      .collection(Collections.users)
      .doc(create.uid)
      .set({
        ...body,
        studio: {
          ...body.studio,
          id: create.uid,
        },
        id: create.uid,
        createdAt: firestore.Timestamp.now(),
      });
    return {
      status: StatusServer.success,
      message: "Usuário criado com sucesso",
    };
  } catch (error) {
    const err = error as FirebaseAuthError;
    return {
      status: StatusServer.error,
      message: handleFirebaseAuthError(err),
    };
  }
}

export async function updateUser(
  data: UpdateProfile,
): Promise<ResponseServerAction> {
  const user = await getUser();
  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    let newImage: string | null = null;
    const incomingImage = data.imageUrl;
    const hasNewImage = incomingImage instanceof File;

    if (hasNewImage) {
      newImage = await uploadImage(incomingImage, `${user.id}/profile`);
    }

    if (newImage && user.imageUrl) {
      await deleteImage(user.imageUrl);
    }

    const imageUrl = hasNewImage
      ? newImage
      : typeof incomingImage === "string"
        ? incomingImage || null
        : incomingImage === null
          ? null
          : user.imageUrl;

    const body = {
      name: data.name,
      birthday: data.birthday,
      phone: data.phone,
      bio: data.bio,
      services: data.services,
      socialLinks: {
        instagram: data.socialLinks.instagram || null,
        facebook: data.socialLinks.facebook || null,
        tiktok: data.socialLinks.tiktok || null,
        youtube: data.socialLinks.youtube || null,
        twitter: data.socialLinks.twitter || null,
      },
      imageUrl: imageUrl,
      updatedAt: firestore.Timestamp.now(),
    };

    await db.collection(Collections.users).doc(user.id).update(body);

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

export async function updateStudio(
  data: UpdateStudioData,
): Promise<ResponseServerAction> {
  const user = await getUser();
  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  if (user.role !== Role.Admin) {
    return {
      status: StatusServer.error,
      message: "Apenas administradores podem atualizar dados do estúdio",
    };
  }

  try {
    const studioSlug = createSlug(data.name || "");
    const updatedAt = firestore.Timestamp.now();
    const studioUsers = await db
      .collection(Collections.users)
      .where("studio.id", "==", user.studio.id)
      .get();

    const batch = db.batch();
    studioUsers.docs.forEach((docItem) => {
      batch.update(docItem.ref, {
        "studio.name": data.name,
        "studio.slug": studioSlug,
        "studio.email": data.email,
        "studio.phone": data.phone,
        "studio.slogan": data.slogan,
        "studio.styles": data.styles,
        "studio.address": data.address,
        "studio.cnpj": data.cnpj,
        updatedAt,
      });
    });

    if (!studioUsers.empty) {
      await batch.commit();
    }

    return {
      status: StatusServer.success,
      message: "Dados do estúdio atualizados com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao atualizar dados do estúdio:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao atualizar dados do estúdio",
    };
  }
}

export async function changePassword(
  uid: string,
  currentPass: string,
  newPass: string,
) {
  try {
    const user = await getUser();
    if (!user?.email) {
      throw new Error("Usuário não autenticado");
    }

    const login = await signInWithEmailAndPassword(
      authClient,
      user.email,
      currentPass,
    );

    if (!login.user.uid) {
      throw new Error("Senha atual incorreta");
    }

    await auth().updateUser(uid, { password: newPass });

    return {
      status: StatusServer.success,
      message: "Senha atualizada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deleteAccount(userId: string, confirm: boolean) {
  try {
    if (!userId) {
      throw new Error("Usuário não encontrado");
    }
    const userDoc = await db.collection(Collections.users).doc(userId).get();

    if (!userDoc.exists) {
      throw new Error("Usuário não encontrado no Firestore");
    }

    await db.collection(Collections.users).doc(userId).delete();
    await auth().deleteUser(userDoc.id);
    await db.collection(Collections.deleted).doc().create({
      userId,
      deletedAt: new Date(),
      confirm,
      email: userDoc.data()?.email,
      name: userDoc.data()?.name,
    });
  } catch (error) {
    console.error("Erro ao deletar conta:", error);
    throw new Error("Erro ao deletar conta");
  }
}

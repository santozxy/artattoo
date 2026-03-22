"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
  FirebaseAuthError,
  handleFirebaseAuthError,
} from "@/lib/firebase/handle-firebase-auth-error";
import { createSlug } from "@/utils/text";
import { auth } from "firebase-admin";
import { deleteImage, uploadImage } from "../storage/actions";
import {
  CreateUser,
  UpdateCatalogSettingsData,
  UpdateCompanyData,
  UpdateProfile,
} from "./types";
import {
  DEFAULT_CATALOG_PRIMARY_COLOR,
  normalizeHexColor,
} from "@/utils/calalog";

export async function createUser(data: CreateUser) {
  try {
    const create = await auth().createUser({
      email: data.email,
      password: data.password,
    });
    const body: CreateUser = {
      ...data,
      role: "admin",
      active: true,
      catalog: {
        workImages: [],
        primaryColor: DEFAULT_CATALOG_PRIMARY_COLOR,
      },
      company: {
        ...data.company,
        slug: createSlug(data.company.name),
      },
      subscription: {
        isTrial: true,
        isSubscribed: false,
        status: "active",
        nextCharge: 0,
        price: 0,
        start: new Date(),
        plan: "Teste",
        cycle: "Modo teste",
        limits: {
          appointments: 60,
          budgets: 60,
          professionals: 0,
          clients: 60,
          catalogs: false,
        },
      },
    };

    if (body.confirmPassword) {
      delete body.confirmPassword;
    }
    await db
      .collection(Collections.users)
      .doc(create.uid)
      .set({
        ...body,
        company: {
          ...body.company,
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
    const userId = user.id;
    let newImage: { url: string } | null = null;
    const hasNewImage =
      data.imageUrl &&
      data.imageUrl !== user.imageUrl &&
      data.imageUrl.startsWith("data:");

    if (hasNewImage) {
      newImage = await uploadImage({
        base64: data.imageUrl || "",
        folder: `${userId}/profile`,
      });
    }

    if (newImage && user.imageUrl) {
      await deleteImage(user.imageUrl);
    }

    const imageUrl = hasNewImage
      ? newImage?.url
      : user.imageUrl === data.imageUrl
        ? user.imageUrl
        : null;

    const body = {
      name: data.name,
      birthday: data.birthday,
      phone: data.phone,
      bio: data.bio,
      services: data.services,
      imageUrl: imageUrl,
      updatedAt: firestore.Timestamp.now(),
    };

    await db.collection(Collections.users).doc(userId).update(body);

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

export async function updateCompany(
  data: UpdateCompanyData,
): Promise<ResponseServerAction> {
  const user = await getUser();
  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  if (user.role !== "admin") {
    return {
      status: StatusServer.error,
      message: "Apenas administradores podem atualizar dados da empresa",
    };
  }

  try {
    await db
      .collection(Collections.users)
      .doc(user.id)
      .update({
        "company.name": data.name,
        "company.slug": createSlug(data.name || ""),
        "company.email": data.email,
        "company.phone": data.phone,
        "company.about": data.about,
        "company.address": data.address,
        "company.cnpj": data.cnpj,
        updatedAt: firestore.Timestamp.now(),
      });

    return {
      status: StatusServer.success,
      message: "Dados da empresa atualizados com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao atualizar dados da empresa:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao atualizar dados da empresa",
    };
  }
}

export async function updateCatalog(
  data: UpdateCatalogSettingsData,
): Promise<ResponseServerAction<UpdateCatalogSettingsData>> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    let previousWorkImages = user.catalog?.workImages || [];

    if (user.role !== "admin") {
      const professionalDoc = await db
        .collection(Collections.users)
        .doc(user.company.id)
        .collection(Collections.professionals)
        .doc(user.id)
        .get();

      if (professionalDoc.exists) {
        const professionalData = professionalDoc.data();
        previousWorkImages =
          (professionalData?.catalog?.workImages as string[]) ||
          (professionalData?.workImages as string[]) ||
          [];
      }
    }

    const hasBase64Image = data.catalog.workImages.some((image) =>
      image.startsWith("data:"),
    );

    if (hasBase64Image) {
      return {
        status: StatusServer.error,
        message:
          "Foram encontradas imagens não enviadas. Faça o upload antes de salvar o catálogo.",
      };
    }

    const workImages = data.catalog.workImages.filter((image) =>
      image.startsWith("https:"),
    );
    const currentPrimaryColor =
      user.catalog?.primaryColor || DEFAULT_CATALOG_PRIMARY_COLOR;
    const requestedPrimaryColor = normalizeHexColor(data.catalog.primaryColor);
    const nextPrimaryColor =
      user.role === "admin"
        ? requestedPrimaryColor || currentPrimaryColor
        : currentPrimaryColor;

    const nextImagesSet = new Set(workImages);
    const imagesToDelete = previousWorkImages.filter(
      (imageUrl) => imageUrl && !nextImagesSet.has(imageUrl),
    );

    if (imagesToDelete.length > 0) {
      await Promise.all(
        imagesToDelete.map((imageUrl) => deleteImage(imageUrl)),
      );
    }

    if (user.role === "admin") {
      await db.collection(Collections.users).doc(user.id).update({
        "catalog.workImages": workImages,
        "catalog.primaryColor": nextPrimaryColor,
        updatedAt: firestore.Timestamp.now(),
      });
    } else {
      await db.collection(Collections.users).doc(user.id).set(
        {
          catalog: {
            workImages,
          },
          updatedAt: firestore.Timestamp.now(),
        },
        { merge: true },
      );

      await db
        .collection(Collections.users)
        .doc(user.company.id)
        .collection(Collections.professionals)
        .doc(user.id)
        .set(
          {
            catalog: {
              workImages,
            },
            updatedAt: firestore.Timestamp.now(),
          },
          { merge: true },
        );
    }

    return {
      status: StatusServer.success,
      message: "Configurações do catálogo atualizadas com sucesso!",
      data: {
        catalog: {
          workImages,
          primaryColor: nextPrimaryColor,
        },
      },
    };
  } catch (error) {
    console.error("Erro ao atualizar configurações do catálogo:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao atualizar configurações do catálogo",
    };
  }
}

export async function uploadCatalogWorkImage(
  base64: string,
): Promise<ResponseServerAction<string>> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  if (!base64 || !base64.startsWith("data:")) {
    return {
      status: StatusServer.error,
      message: "Imagem inválida para upload",
    };
  }

  try {
    const uploadedImage = await uploadImage({
      base64,
      folder: `${user.company.id}/catalog/${user.id}`,
    });

    return {
      status: StatusServer.success,
      message: "Imagem enviada com sucesso",
      data: uploadedImage.url,
    };
  } catch (error) {
    console.error("Erro ao enviar imagem do catálogo:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao enviar imagem do catálogo",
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
    if (user?.password !== currentPass) {
      throw new Error("Senha atual incorreta");
    }
    await auth().updateUser(uid, { password: newPass });
    await db
      .collection(Collections.users)
      .doc(uid)
      .update({ password: newPass });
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

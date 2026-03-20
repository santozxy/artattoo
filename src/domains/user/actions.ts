"use server";

import { StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firebaseAdmin } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { auth } from "firebase-admin";
import { Timestamp } from "firebase/firestore";
import { CreateUser, Role, UpdateUser } from "./types";
import {
  FirebaseAuthError,
  handleFirebaseAuthError,
} from "@/lib/firebase/handle-firebase-auth-error";
import { deleteImage, uploadImage } from "../storage/actions";

export async function createUser(data: CreateUser) {
  try {
    const create = await auth().createUser({
      email: data.email,
      password: data.password,
    });
    const body: CreateUser = {
      ...data,
      role: Role.Admin,
      active: true,
      birthday: data.birthday
        ? data.birthday.split("/").reverse().join("-")
        : null,
      subscription: {
        isTrial: true,
        isSubscribed: false,
        status: "active",
        nextCharge: 0,
        price: 0,
        start: new Date(),
        plan: "Teste",
        cycle: "Modo teste",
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
        createdAt: firebaseAdmin.firestore.Timestamp.now(),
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

export async function updateUser(data: UpdateUser) {
  const user = await getUser();
  if (!user) return;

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
        folder: "profile",
        userId: userId,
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

    await db.collection(Collections.users).doc(userId).update({
      name: data.name,
      phone: data.phone,
      imageUrl: imageUrl,
      updatedAt: Timestamp.now().toMillis(),
    });

    return true;
  } catch (error) {
    console.error("Erro ao salvar perfil:", error);
    return false;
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

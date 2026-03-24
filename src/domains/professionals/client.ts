"use client";
import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import {
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import type { Professional, ProfessionalOption } from "./types";
import { getUserById } from "../user/client";

export async function getProfessionals(companyId: string) {
  const professionalRef = collection(
    db,
    Collections.users,
    companyId,
    Collections.professionals,
  );
  const q = query(professionalRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt ? data.updatedAt.toDate() : null,
    } as Professional;
  });
}

export async function getProfessionalsForSelect(companyId: string) {
  const owner = await getUserById(companyId);

  const professionalRef = collection(
    db,
    Collections.users,
    companyId,
    Collections.professionals,
  );
  const q = query(professionalRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name as string,
      imageUrl: data.imageUrl || null,
      bio: data.bio || null,
      services: data.services || [],
      catalog: {
        workImages: data.catalog?.workImages || [],
      },
    } as ProfessionalOption;
  });
}

export async function getTotalEmployees(companyId: string, active?: boolean) {
  const professionalsRef = collection(
    db,
    Collections.users,
    companyId,
    Collections.professionals,
  );
  const q = active
    ? query(professionalsRef, where("active", "==", active))
    : professionalsRef;
  const querySnapshot = await getCountFromServer(q);
  return querySnapshot.data().count;
}

export async function getProfessional(
  companyId: string,
  professionalId: string,
) {
  try {
    const professionalRef = doc(
      db,
      Collections.users,
      companyId,
      Collections.professionals,
      professionalId,
    );
    const docSnap = await getDoc(professionalRef);
    if (!docSnap.exists()) {
      return null;
    }

    const data = docSnap.data();
    return {
      ...data,
      createdAt: data.createdAt.toDate(),
      id: data.id,
    } as Professional;
  } catch (error) {
    throw error;
  }
}

export async function getProfessionalById(
  companyId: string,
  professionalId: string,
): Promise<Professional | null> {
  const professionalRef = doc(
    db,
    Collections.users,
    companyId,
    Collections.professionals,
    professionalId,
  );
  const docSnap = await getDoc(professionalRef);
  if (!docSnap.exists()) {
    return null;
  }
  const data = docSnap.data();
  return {
    ...data,
    createdAt: data.createdAt.toDate(),
    id: data.id,
  } as Professional;
}

export async function getActiveProfessionals(companyId: string) {
  const professionalsRef = collection(
    db,
    Collections.users,
    companyId,
    Collections.professionals,
  );
  const q = query(professionalsRef, where("active", "==", true));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      createdAt: data.createdAt.toDate(),
      id: doc.id,
    } as Professional;
  });
}

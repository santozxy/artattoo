import { Auth } from "@/domains/auth/types";
import { Collections } from "@/lib/firebase/collections";
import { auth, db } from "@/lib/firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import {
  doc,
  getDoc,
  getDocs,
  collectionGroup,
  query,
  where,
} from "firebase/firestore";

export async function verifyExistUser(id: string) {
  if (!id) return null;
  try {
    const userDocRef = doc(db, Collections.users, id);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      const data = userDoc.data();
      return {
        ...data,
        createdAt: data.createdAt.toDate(),
      } as Auth;
    }
    throw new Error("User not found");
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function reauthenticateUser(id: string) {
  if (!id) return null;
  try {
    const userDocRef = doc(db, Collections.users, id);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      const data = userDoc.data();
      const { user } = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );
      return user;
    }
    throw new Error("User not found");
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function getUserByEmail(email: string) {
  try {
    const userQuery = query(
      collectionGroup(db, Collections.users),
      where("email", "==", email),
    );
    const userSnapshot = await getDocs(userQuery);
    if (!userSnapshot.empty) {
      const userDoc = userSnapshot.docs[0];
      const data = userDoc.data();
      return {
        ...data,
        createdAt: data.createdAt.toDate(),
      } as Auth;
    }

    return null;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

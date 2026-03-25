"use server";
import { auth } from "@/lib/firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getUserById } from "../user/server";
import { Credentials } from "./types";

export async function login(credentials: Credentials) {
  try {
    const { user } = await signInWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password,
    );
    const response = await getUserById(user.uid);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

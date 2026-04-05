import { z } from "zod";

export const envSchema = z.object({
  NEXT_PUBLIC_BASE_URL: z.string().nonempty("Env NEXT_PUBLIC_BASE_URL é obrigatória"),
  NEXT_PUBLIC_FIREBASE_API_KEY: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_API_KEY é obrigatória"),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN é obrigatória"),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_PROJECT_ID é obrigatória"),
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET é obrigatória"),
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID é obrigatória"),
  NEXT_PUBLIC_FIREBASE_APP_ID: z
    .string()
    .nonempty("Env NEXT_PUBLIC_FIREBASE_APP_ID é obrigatória"),

  // Firebase (server)
  FIREBASE_CLIENT_EMAIL: z
    .string()
    .nonempty("Env FIREBASE_CLIENT_EMAIL é obrigatória"),
  FIREBASE_PRIVATE_KEY: z
    .string()
    .nonempty("Env FIREBASE_PRIVATE_KEY é obrigatória"),

  // NextAuth
  NEXTAUTH_SECRET: z.string().nonempty("Env NEXTAUTH_SECRET é obrigatória"),

  // Gemini
  GOOGLE_GEMINI_API: z.string().nonempty("Env GOOGLE_GEMINI_API é obrigatória"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Erro nas variáveis de ambiente:",
    parsedEnv.error.flatten().fieldErrors,
  );
  throw new Error("Erro nas variáveis de ambiente");
}

export const env = parsedEnv.data;

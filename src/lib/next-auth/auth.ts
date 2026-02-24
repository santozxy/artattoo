import { login } from "@/domains/auth/server";
import type { Auth } from "@/domains/auth/types";
import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email e senha são necessários");
        }
        try {
          const auth = await login(credentials);
          if (auth) {
            console.log("Auth successful:", auth);
            return auth;
          }
          return null;
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update" && session) {
        token.id = session.id;
        token.email = session.email;
        token.name = session.name;
        token.phone = session.phone;
      }
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.phone = user.phone;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session) {
        session.user = token as Auth;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 1, // 1 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getUserSession() {
  const session = await getServerSession(authOptions);
  return session?.user as Auth | null;
}

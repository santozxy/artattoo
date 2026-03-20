import { Logo } from "@/components/logo";
import { RegisterForm } from "./components/register-form";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="sm:h-dvh bg-linear-to-b from-muted/40 via-background to-background">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container max-w-4xl mx-auto h-14 flex items-center justify-center">
          <Logo />
        </div>
      </header>
      <div className="container max-w-4xl mx-auto space-y-6 h-full justify-center sm:flex flex-col">
        <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
          <RegisterForm />
        </div>
        <div className="text-center text-sm">
          Já tem uma conta?{" "}
          <Link
            href="/login"
            className="underline underline-offset-4 font-semibold hover:text-primary"
          >
            Faça login
          </Link>
        </div>
      </div>
    </div>
  );
}

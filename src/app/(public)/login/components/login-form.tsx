"use client";


import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Credentials } from "@/domains/auth/types";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function LoginForm() {
  const { handleSubmit, control } = useForm<Credentials>();
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (data: Credentials) => {
    setIsLoading(true);
    setError("");
    try {
      const result = await signIn("credentials", { ...data, redirect: false });
      if (result?.error) {
        console.error("Login error:", result.error);
        setError("Credenciais inválidas. Tente novamente.");
        setIsLoading(false);
        return;
      }
      router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setError("Ocorreu um erro ao fazer login. Tente novamente.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Entre com seu email e senha para acessar o sistema
        </p>
      </div>
      <form onSubmit={handleSubmit(handleLogin)} className="grid gap-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <ControlledInput
          control={control}
          name="email"
          label="Email"
          placeholder="Digite seu email"
          type="email"
          rules={{ required: "Email é obrigatório" }}
        />
        <ControlledInput
          control={control}
          name="password"
          label="Senha"
          placeholder="Digite sua senha"
          type="password"
          rules={{ required: "Senha é obrigatória" }}
        />
        <Button
          loading={isLoading}
          type="submit"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
      <div className="text-center text-sm">
        Não tem uma conta?{" "}
        <Link
          href="/register"
          className="underline underline-offset-4 text-primary"
        >
          Registre-se
        </Link>
      </div>
    </div>
  );
}

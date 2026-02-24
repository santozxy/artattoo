import { Logo } from "@/components/logo";
import { Particles } from "@/components/ui/particles";
import { AnalogClock } from "./components/analog-clock";
import { LoginForm } from "./components/login-form";

export default function LoginPage() {
  return (
    <div className="grid h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden dark:bg-black/50 bg-zinc-900 lg:block overflow-hidden">
        <Particles quantity={120} staticity={10} className="h-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="items-center justify-center  text-center transform transition-all flex flex-col gap-4">
            <AnalogClock />
            <h2 className="font-bold text-4xl text-white mb-4">
              Tempo é o seu maior ativo
            </h2>
            <p className="text-white/90 text-lg w-96 text-center">
              Transforme minutos em produtividade e reservas em crescimento
            </p>

            <span className="text-sm font-medium text-white/60">
              Simplifique. Organize. Cresça.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Logo } from "@/components/logo";
import { Particles } from "@/components/ui/particles";
import { Presentation } from "./components/presentation";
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
        <Particles quantity={200} staticity={5} className="h-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <Presentation />
        </div>
      </div>
    </div>
  );
}

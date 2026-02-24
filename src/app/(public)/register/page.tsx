import { Logo } from "@/components/logo";
import { RegisterForm } from "./components/register-form";

export default function RegisterPage() {
  return (
    <div className=" h-screen flex flex-col">
      <div className="flex items-center justify-between p-10 ">
        <Logo />
      </div>
      <div className="flex flex-col justify-center  mx-auto h-screen w-full md:max-w-4xl sm:max-w-3xl">
        <div className="flex flex-col gap-4 p-6 ">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

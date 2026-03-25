"use client";

import { Rocket, Settings, UserPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Crie sua Conta",
    description:
      "Cadastre-se em menos de 2 minutos. Sem cartão de crédito, sem compromisso. Teste grátis por 15 dias.",
  },
  {
    icon: Settings,
    step: "02",
    title: "Configure seu Estúdio",
    description:
      "Adicione seus serviços, horários de atendimento, preços e personalize o perfil do seu estúdio.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Comece a Faturar",
    description:
      "Envie orçamentos, receba agendamentos e gerencie tudo em um só lugar. Simples assim.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="py-24 md:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">
            Como Funciona
          </p>
          <h2 className="mt-4 text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Comece em 3 passos simples
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Não precisa ser complicado. Configure seu estúdio e comece a
            atender com mais qualidade.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {/* Connecting line */}
          <div className="pointer-events-none absolute top-14 left-[16.6%] right-[16.6%] hidden md:block">
            <div
              className={`h-px bg-linear-to-r from-primary/20 via-primary/50 to-primary/20 transition-all duration-1000 ${
                isVisible ? "w-full opacity-100" : "w-0 opacity-0"
              }`}
            />
          </div>

          {steps.map((step, i) => (
            <div
              key={step.step}
              className={`relative text-center transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              {/* Icon circle */}
              <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-700 ${
                    isVisible ? "scale-100 bg-primary/10" : "scale-0 bg-primary/0"
                  }`}
                  style={{ transitionDelay: `${i * 200 + 100}ms` }}
                />
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-background transition-all duration-500 ${
                    isVisible ? "scale-100" : "scale-0"
                  }`}
                  style={{ transitionDelay: `${i * 200 + 200}ms` }}
                >
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
              </div>

              {/* Step number */}
              <span className="mb-2 inline-block font-(family-name:--font-unbounded) text-sm font-bold text-primary">
                {step.step}
              </span>

              <h3 className="mt-1 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

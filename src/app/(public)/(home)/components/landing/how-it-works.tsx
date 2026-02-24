import { Building2, FileText, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Building2,
    title: "Cadastre imoveis e clientes",
    description:
      "Adicione seus imoveis com detalhes e valores. Cadastre seus clientes com documentos e historico completo.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Crie contratos com cobranca automatica",
    description:
      "Configure contratos digitais e o Rentz gera as cobranças automaticamente. Sem planilhas, sem esquecimentos.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Acompanhe tudo com relatorios com IA",
    description:
      "Visualize o desempenho no dashboard e receba insights inteligentes da IA para tomar decisoes melhores.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Como funciona
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            Simples de comecar, poderoso de usar
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Em tres passos voce ja esta no controle total dos seus alugueis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-border" />
              )}

              <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-6">
                <step.icon className="w-8 h-8 text-primary" />
                <span className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

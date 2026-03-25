"use client";

import {
    BarChart3,
    CalendarCheck,
    FileText,
    LayoutDashboard,
    MessageSquare,
    Receipt,
    Sparkles,
    Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Inteligente",
    description:
      "Visão geral completa do seu negócio com métricas em tempo real, gráficos de faturamento e indicadores de performance.",
  },
  {
    icon: FileText,
    title: "Orçamentos com IA",
    description:
      "Crie orçamentos completos com link público. A IA analisa o projeto e sugere o preço ideal baseado no mercado.",
    highlight: true,
  },
  {
    icon: CalendarCheck,
    title: "Agendamentos",
    description:
      "Agenda visual e intuitiva com confirmação automática por WhatsApp. Nunca mais perca um horário.",
  },
  {
    icon: Users,
    title: "Gestão de Clientes",
    description:
      "Cadastro completo com histórico de tatuagens, preferências, alergias e todo o relacionamento.",
  },
  {
    icon: Receipt,
    title: "Controle de Despesas",
    description:
      "Registre todas as despesas do estúdio: materiais, aluguel, tintas, agulhas. Controle total do lucro real.",
  },
  {
    icon: BarChart3,
    title: "Relatórios com IA",
    description:
      "Relatórios inteligentes que identificam tendências, sugerem melhorias e ajudam a tomar decisões lucrativas.",
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: "Integração WhatsApp",
    description:
      "Envie confirmações, lembretes e mensagens automáticas. Reduza faltas em até 70%.",
  },
  {
    icon: Sparkles,
    title: "Inteligência Artificial",
    description:
      "IA integrada: precificação, relatórios preditivos, sugestões de horários e análise de desempenho.",
    highlight: true,
  },
];

function AnimatedCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative rounded-xl border p-6 transition-all duration-500 hover:-translate-y-1 ${
        feature.highlight
          ? "border-primary/30 bg-primary/5 hover:border-primary/50 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/5"
          : "border-border bg-card hover:border-primary/20 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/5"
      } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={`mb-4 inline-flex rounded-lg p-2.5 transition-colors duration-300 ${
          feature.highlight
            ? "bg-primary/10 text-primary"
            : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
        }`}
      >
        <feature.icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {feature.description}
      </p>
    </div>
  );
}

export function Features() {
  return (
    <section id="funcionalidades" className="relative py-24 md:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">
            Funcionalidades
          </p>
          <h2 className="mt-4 text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Tudo que você precisa em um só lugar
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Do primeiro contato ao pós-atendimento, o Artattoo cuida de cada
            etapa do seu trabalho como tatuador.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <AnimatedCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

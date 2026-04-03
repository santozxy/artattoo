"use client";

import { Brain, DollarSign, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const aiFeatures = [
  {
    icon: DollarSign,
    title: "Precificação Inteligente",
    description:
      "A IA analisa tamanho, complexidade, cores, região do corpo e compara com preços do mercado local.",
    example: {
      input: "Tattoo realista, 15cm, braco, preto e cinza",
      output: "Sugestão: R$ 800 - R$ 1.200",
    },
  },
  {
    icon: TrendingUp,
    title: "Relatórios Preditivos",
    description:
      "Identifica tendências de faturamento, períodos de baixa e sugere ações para maximizar lucros.",
    example: {
      input: "Histórico de 6 meses analisado",
      output: "Previsão: +18% no próximo trimestre",
    },
  },
  {
    icon: Brain,
    title: "Insights Automáticos",
    description:
      "Sugestões sobre melhor horário de atendimento, serviços mais rentáveis e oportunidades de upsell.",
    example: {
      input: "Análise de 342 atendimentos",
      output: "Insight: Terça-feira é seu dia mais lucrativo",
    },
  },
];

function TypewriterText({ text, isVisible }: { text: string; isVisible: boolean }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!isVisible) return;
    setDisplayed("");
    let i = 0;
    const timer = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [text, isVisible]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && isVisible && (
        <span className="animate-pulse text-primary">|</span>
      )}
    </span>
  );
}

export function AIShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  useEffect(() => {
    if (!isVisible) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % aiFeatures.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section
      ref={ref}
      id="inteligencia-artificial"
      className="relative border-y border-border/30 bg-secondary/20 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-primary">
                Potencializado por IA
              </span>
            </div>
            <h2 className="text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Inteligência artificial trabalhando por você
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Nossa IA foi treinada com dados do mercado de tatuagem brasileiro
              para oferecer insights precisos e relevantes para o seu negócio.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              {aiFeatures.map((feature, i) => (
                <button
                  key={feature.title}
                  onClick={() => setActiveIndex(i)}
                  className={`flex gap-4 rounded-xl p-4 text-left transition-all duration-300 ${
                    activeIndex === i
                      ? "border border-primary/30 bg-primary/5"
                      : "border border-transparent hover:bg-secondary/50"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                      activeIndex === i ? "bg-primary/20" : "bg-secondary"
                    }`}
                  >
                    <feature.icon
                      className={`h-5 w-5 transition-colors duration-300 ${
                        activeIndex === i ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right - AI Card demo */}
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Artattoo IA</p>
                  <p className="text-xs text-muted-foreground">Assistente inteligente</p>
                </div>
                <div className="ml-auto flex h-2 w-2 items-center">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-primary opacity-30" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </div>
              </div>

              {/* Active feature display */}
              <div className="space-y-4">
                {aiFeatures.map((feature, i) => (
                  <div
                    key={feature.title}
                    className={`overflow-hidden rounded-lg border border-border bg-background transition-all duration-500 ${
                      activeIndex === i
                        ? "max-h-40 border-primary/30 opacity-100"
                        : "max-h-12 opacity-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 p-3">
                      <feature.icon className="h-4 w-4 text-primary" />
                      <p className="text-xs font-medium text-foreground">
                        {feature.title}
                      </p>
                    </div>
                    {activeIndex === i && (
                      <div className="space-y-2 px-3 pb-3">
                        <div className="rounded-md bg-secondary/50 px-3 py-2">
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-muted-foreground/80">
                              {"Input: "}
                            </span>
                            {feature.example.input}
                          </p>
                        </div>
                        <div className="rounded-md bg-primary/10 px-3 py-2">
                          <p className="text-xs font-medium text-primary">
                            <TypewriterText
                              text={feature.example.output}
                              isVisible={activeIndex === i && isVisible}
                            />
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Decorative dots */}
              <div className="mt-6 flex justify-center gap-2">
                {aiFeatures.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === i ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30"
                    }`}
                    aria-label={`Feature ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-primary/5 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Lucas Mendes",
    role: "Tatuador, 8 anos de experiência",
    location: "São Paulo, SP",
    text: "O Artattoo mudou completamente a forma como gerencio meu estúdio. Antes eu perdia horas organizando agenda no papel. Agora tudo é automático e profissional.",
    stars: 5,
  },
  {
    name: "Camila Torres",
    role: "Proprietária do Ink Studio",
    location: "Rio de Janeiro, RJ",
    text: "A integração com WhatsApp reduziu minhas faltas em 65%. Os clientes recebem lembretes automáticos e eu não preciso ficar mandando mensagem um por um.",
    stars: 5,
  },
  {
    name: "Rafael Costa",
    role: "Tatuador freelancer",
    location: "Curitiba, PR",
    text: "A função de orçamento com IA é incrível. Ela sugere preços baseados no tamanho, complexidade e localização. Me ajudou a precificar melhor meu trabalho.",
    stars: 5,
  },
  {
    name: "Juliana Alves",
    role: "Gestora, Black Art Tattoo",
    location: "Belo Horizonte, MG",
    text: "Os relatórios com IA me mostraram que eu estava gastando demais com materiais. Consegui reduzir custos em 30% nos primeiros 3 meses.",
    stars: 5,
  },
  {
    name: "Diego Ferreira",
    role: "Tatuador e piercings",
    location: "Florianópolis, SC",
    text: "Atendo sozinho e o Artattoo é como ter um assistente 24h. O link de orçamento público facilitou muito a vida dos meus clientes. Recomendo demais!",
    stars: 5,
  },
  {
    name: "Mariana Silva",
    role: "Proprietária, Studio M Ink",
    location: "Brasília, DF",
    text: "Gerencio 5 tatuadores no meu estúdio e o controle de despesas e faturamento ficou transparente. Cada artista consegue ver seu próprio desempenho.",
    stars: 5,
  },
];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-600 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Stars */}
      <div className="mb-4 flex gap-1">
        {Array.from({ length: testimonial.stars }).map((_, j) => (
          <Star key={j} className="h-4 w-4 fill-primary text-primary" />
        ))}
      </div>

      {/* Quote */}
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {`"${testimonial.text}"`}
      </p>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
          {testimonial.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            {testimonial.name}
          </p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
          <p className="text-xs text-muted-foreground/60">
            {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative border-y border-border/30 bg-secondary/20 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 h-75 w-75 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">
            Depoimentos
          </p>
          <h2 className="mt-4 text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Quem usa, recomenda
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Veja o que tatuadores e donos de estúdio falam sobre o Artattoo.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

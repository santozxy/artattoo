"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Tatuadores Ativos", target: 10, suffix: "+", decimal: false },
  {
    label: "Agendamentos Realizados",
    target: 1,
    suffix: "k+",
    decimal: false,
  },
  {
    label: "Faturados na Plataforma",
    target: 40,
    suffix: "k+",
    prefix: "R$ ",
    decimal: false,
  },
  {
    label: "Satisfação dos Usuários",
    target: 98,
    suffix: "%",
    decimal: false,
  },
];

function useCountUp(target: number, duration: number, isVisible: boolean) {
  const [count, setCount] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isVisible || hasStarted.current) return;
    hasStarted.current = true;

    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return count;
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative border-y border-border/30 bg-secondary/30 py-16 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 h-40 w-40 -translate-y-1/2 rounded-full bg-primary/5 blur-[80px]" />
        <div className="absolute top-1/2 right-1/4 h-40 w-40 -translate-y-1/2 rounded-full bg-primary/5 blur-[80px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  label,
  target,
  suffix,
  prefix,
  isVisible,
}: {
  label: string;
  target: number;
  suffix: string;
  prefix?: string;
  decimal?: boolean;
  isVisible: boolean;
}) {
  const count = useCountUp(target, 2000, isVisible);

  return (
    <div className="text-center">
      <p className="font-(family-name:--font-unbounded) text-3xl font-bold text-foreground md:text-4xl">
        {prefix}
        {count.toLocaleString("pt-BR")}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

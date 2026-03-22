"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef } from "react";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const color = "rgb(185, 138, 6,";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${p.opacity})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `${color}${2 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px] animate-pulse-glow" />
      </div>

      {/* Decorative tattoo lines left */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 z-0 hidden lg:block">
        <svg
          width="120"
          height="400"
          viewBox="0 0 120 400"
          fill="none"
          className="opacity-[0.08]"
        >
          <path d="M60 0 L60 400" stroke="url(#hlg)" strokeWidth="1" />
          <path
            d="M40 100 Q60 150 80 100"
            stroke="url(#hlg)"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M30 200 Q60 260 90 200"
            stroke="url(#hlg)"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M40 300 Q60 350 80 300"
            stroke="url(#hlg)"
            strokeWidth="0.5"
            fill="none"
          />
          <circle cx="60" cy="50" r="3" fill="var(--primary)" />
          <circle cx="60" cy="350" r="3" fill="var(--primary)" />
          <defs>
            <linearGradient id="hlg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(74,222,128,0)" />
              <stop offset="50%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="rgba(74,222,128,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Decorative tattoo lines right */}
      <div className="pointer-events-none absolute right-0 top-1/3 z-0 hidden lg:block">
        <svg
          width="80"
          height="300"
          viewBox="0 0 80 300"
          fill="none"
          className="opacity-[0.06]"
        >
          <path d="M40 0 L40 300" stroke="url(#hlg2)" strokeWidth="1" />
          <circle
            cx="40"
            cy="75"
            r="20"
            stroke="var(--primary)"
            strokeWidth="0.5"
            fill="none"
          />
          <circle
            cx="40"
            cy="150"
            r="15"
            stroke="var(--primary)"
            strokeWidth="0.5"
            fill="none"
          />
          <circle
            cx="40"
            cy="225"
            r="25"
            stroke="var(--primary)"
            strokeWidth="0.5"
            fill="none"
          />
          <defs>
            <linearGradient id="hlg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(74,222,128,0)" />
              <stop offset="50%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="rgba(74,222,128,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <div className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Sistema #1 para tatuadores no Brasil
        </div>

        {/* Main heading */}
        <h1 className="mt-8 animate-fade-in-up font-(family-name:--font-unbounded) text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-7xl lg:text-[5.5rem]">
          <span className="text-balance">Sua arte merece</span>
          <br />
          <span className="relative mt-2 inline-block">
            <span className="bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent font-(family-name:--font-irish-grover)">
              Artattoo
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full opacity-40"
              height="8"
              viewBox="0 0 300 8"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M1 5.5C60 2 120 7 150 4C180 1 240 6 299 3"
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-8 max-w-2xl animate-fade-in-up text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl [animation-delay:200ms]">
          O sistema completo de agendamento para tatuadores e estúdios.
          Gerencie orçamentos, clientes, agenda, financeiro e automações em
          uma única
          plataforma.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex animate-fade-in-up flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:400ms]">
          <Button
            size="lg"
            className="group h-14 gap-2 rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/90 hover:shadow-primary/30"
          >
            Comece Grátis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 gap-2 rounded-xl border-border/60 px-8 text-base text-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5"
          >
            <Play className="h-4 w-4" />
            Veja como funciona
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid animate-fade-in-up grid-cols-3 gap-8 border-t border-border/30 pt-10 [animation-delay:600ms]">
          {[
            { value: "10+", label: "Tatuadores ativos" },
            { value: "1k+", label: "Agendamentos/mês" },
            { value: "98%", label: "Satisfação" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-(family-name:--font-unbounded) text-2xl font-bold text-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:1s]">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground">Role para baixo</span>
          <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
            <div className="mx-auto h-2 w-1.5 animate-bounce rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

export function Presentation() {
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
        <h1 className="mt-8 animate-fade-in-up font-(family-name:--font-unbounded) text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-7xl lg:text-[3.5rem]">
          <span className="text-balance">Sua arte merece</span>
          <br />
          <span className="relative mt-2 inline-block">
            <span className="bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent">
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
      </div>
    </section>
  );
}

"use client";

import type { UserBySlugStudio } from "@/domains/user/types";

interface AboutSectionProps {
  owner: UserBySlugStudio;
}

export function AboutSection({ owner }: AboutSectionProps) {
  if (!owner.bio) {
    return null;
  }

  return (
    <section
      id="about"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="rounded-3xl border border-border/50 bg-card/80 p-8 backdrop-blur-sm sm:p-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="font-(family-name:--font-unbounded) text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Sobre
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
            {owner.bio}
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import type { CtaSettings } from "@/domains/catalog/types";
import { ArrowRightIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";

interface CtaSectionProps {
  ctaSettings: CtaSettings;
  slug: string;
  whatsappPhone?: string;
}

export function CtaSection({
  ctaSettings,
  slug,
  whatsappPhone,
}: CtaSectionProps) {
  if (!ctaSettings.enabled) {
    return null;
  }

  return (
    <section
      id="cta"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 sm:p-12">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl" />

        <div className="relative z-10 text-center space-y-6">
          {ctaSettings.title && (
            <h2 className="font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {ctaSettings.title}
            </h2>
          )}

          {ctaSettings.description && (
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              {ctaSettings.description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {ctaSettings.buttonText && (
              <Button
                asChild
                size="lg"
                className="min-w-[200px] text-base font-semibold shadow-lg shadow-primary/25"
              >
                <Link href={`/${slug}/budget`}>
                  {ctaSettings.buttonText}
                  <ArrowRightIcon className="ml-2 size-4" />
                </Link>
              </Button>
            )}

            {ctaSettings.showWhatsapp && whatsappPhone && (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-w-[200px] border-emerald-500/50 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 hover:text-emerald-700"
              >
                <Link
                  href={`https://wa.me/${whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircleIcon className="mr-2 size-5" />
                  Falar no WhatsApp
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

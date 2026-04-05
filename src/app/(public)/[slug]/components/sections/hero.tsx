"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { CatalogSettings } from "@/domains/catalog/types";
import type { UserBySlugStudio } from "@/domains/user/types";
import { styleLabel } from "@/utils/styles";
import { getUserInitials } from "@/utils/text";
import { SparklesIcon, StarIcon } from "lucide-react";
import Link from "next/link";

interface HeroSectionProps {
  owner: UserBySlugStudio;
  settings: CatalogSettings;
  reviewsAverage: number | null;
  reviewsCount: number;
}

export function HeroSection({
  owner,
  settings,
  reviewsAverage,
  reviewsCount,
}: HeroSectionProps) {
  const { hero } = settings;

  const hasReviews = reviewsAverage !== null && reviewsCount > 0;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen py-20"
    >
      {/* Background Image */}
      {hero.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${hero.backgroundImage})`,
          }}
        >
          <div
            className="absolute inset-0 bg-background"
            style={{ opacity: hero.overlayOpacity / 100 }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-background/80 via-transparent to-background/80" />
          <div className="absolute inset-0 bg-linear-to-b from-background/70 via-transparent to-background/90" />
        </div>
      )}

      <div className="relative z-10 w-full">
        <div className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700">
          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
           

            {hero.showBadge && hero.badgeText && (
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
                <SparklesIcon className="size-4" />
                {hero.badgeText}
              </div>
            )}

            {hero.showRating && hasReviews && (
              <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/80 px-4 py-2 text-sm backdrop-blur-sm">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={`size-4 ${
                        star <= Math.round(reviewsAverage)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{reviewsAverage.toFixed(1)}</span>
                <span className="text-muted-foreground">
                  ({reviewsCount} avaliações)
                </span>
              </div>
            )}
          </div>

          {/* Avatar */}
          {hero.showAvatar && (
            <div className="flex justify-center mb-6">
              <Avatar className="size-24 border-4 border-primary/20 shadow-2xl sm:size-32">
                {owner.imageUrl && (
                  <AvatarImage src={owner.imageUrl} alt={owner.name} />
                )}
                <AvatarFallback className="bg-primary/20 text-2xl font-bold text-primary sm:text-3xl">
                  {getUserInitials(owner.name || owner.studio.name)}
                </AvatarFallback>
              </Avatar>
            </div>
          )}

          {/* Studio Name */}
          <div className="text-center space-y-4">
            <h1 className="font-(family-name:--font-unbounded) text-4xl font-bold uppercase tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              {owner.studio.name}
            </h1>

            {owner.studio.slogan && (
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
                {owner.studio.slogan}
              </p>
            )}

            {/* Styles */}
            {owner.studio.styles && owner.studio.styles.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {owner.studio.styles.map((style) => (
                  <span
                    key={style}
                    className="rounded-full border border-border/50 bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground backdrop-blur-sm"
                  >
                    {styleLabel[style]}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            {hero.ctaText && (
              <Button
                asChild
                size="lg"
                className="min-w-50 border border-primary/40 bg-primary text-primary-foreground text-base font-semibold shadow-md shadow-primary/20 hover:bg-primary/90 dark:border-primary/30 dark:shadow-lg dark:shadow-primary/25"
              >
                <Link href={`/${owner.studio.slug}/budget`}>
                  {hero.ctaText}
                </Link>
              </Button>
            )}
            {hero.ctaSecondaryText && (
              <Button
                variant="outline"
                size="lg"
                className="min-w-50 border-primary/30 bg-background/95 text-foreground text-base font-semibold shadow-sm hover:border-primary/50 hover:bg-primary/10 hover:text-primary dark:bg-card/60"
                onClick={() => {
                  document
                    .getElementById("gallery")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {hero.ctaSecondaryText}
              </Button>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:1s]">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Role para baixo
            </span>
            <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
              <div className="mx-auto h-2 w-1.5 animate-bounce rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

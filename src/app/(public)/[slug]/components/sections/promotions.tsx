"use client";

import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/text";
import { BadgePercentIcon, TagIcon } from "lucide-react";
import Image from "next/image";

interface PromotionsSectionProps {
  promotions: CatalogPromotionPreview[];
}

function getDiscountPercentage(promotion: CatalogPromotionPreview) {
  if (!promotion.originalPrice || promotion.originalPrice <= 0) {
    return null;
  }
  if (promotion.promotionalPrice >= promotion.originalPrice) {
    return null;
  }
  const discount =
    ((promotion.originalPrice - promotion.promotionalPrice) /
      promotion.originalPrice) *
    100;
  return Math.round(discount);
}

export function PromotionsSection({ promotions }: PromotionsSectionProps) {
  if (!promotions || promotions.length === 0) {
    return null;
  }

  return (
    <section
      id="promotions"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px w-8 bg-primary" />
        <h2 className="font-(family-name:--font-unbounded) text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
          Promoções
        </h2>
        <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1">
          <TagIcon className="size-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">
            {promotions.length} ativa{promotions.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {promotions.map((promotion) => {
          const discountPercentage = getDiscountPercentage(promotion);

          return (
            <article
              key={promotion.id}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              {promotion.imageUrl && (
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={promotion.imageUrl}
                    alt={promotion.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {discountPercentage && (
                    <div className="absolute right-3 top-3">
                      <Badge
                        variant="default"
                        className="bg-primary text-primary-foreground"
                      >
                        <BadgePercentIcon className="mr-1 size-3" />
                        {discountPercentage}% OFF
                      </Badge>
                    </div>
                  )}
                </div>
              )}

              <div className="p-5 space-y-3">
                <h3 className="font-(family-name:--font-unbounded) text-base font-bold uppercase tracking-tight text-foreground line-clamp-2">
                  {promotion.title}
                </h3>

                {promotion.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {promotion.description}
                  </p>
                )}

                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">
                      {formatCurrency(promotion.promotionalPrice)}
                    </p>
                    {promotion.originalPrice && (
                      <p className="text-sm text-muted-foreground line-through">
                        {formatCurrency(promotion.originalPrice)}
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Válida até {formatDate(promotion.endsAt)}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/text";
import { BadgePercentIcon } from "lucide-react";
import Image from "next/image";
import { Badge } from "../ui/badge";

export interface CatalogPromotionPreview {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  promotionalPrice: number;
  originalPrice: number | null;
  startsAt: Date;
  endsAt: Date;
}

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
  if (!promotions.length) {
    return null;
  }

  return (
    <section className="space-y-3 rounded-3xl border border-border/70 bg-card/90 p-5 text-foreground shadow-sm backdrop-blur-sm">
      <h2 className="font-(family-name:--font-unbounded) text-lg uppercase tracking-[0.12em] text-primary sm:text-xl">
        PROMOÇÕES
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {promotions.map((promotion) => {
          const discountPercentage = getDiscountPercentage(promotion);

          return (
            <article
              key={promotion.id}
              className="space-y-3 rounded-2xl border border-border/70 bg-background/50 p-4"
            >
              {promotion.imageUrl ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/70">
                  <Image
                    src={promotion.imageUrl}
                    alt={promotion.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              ) : null}

              <div className="flex items-start justify-between gap-2">
                <h3 className="line-clamp-2 font-(family-name:--font-unbounded) text-sm font-semibold uppercase tracking-[0.06em] text-foreground sm:text-base">
                  {promotion.title}
                </h3>

                {discountPercentage ? (
                  <Badge variant={"success"}>
                    <BadgePercentIcon className="size-3" />
                    {discountPercentage}%
                  </Badge>
                ) : null}
              </div>

              {promotion.description ? (
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {promotion.description}
                </p>
              ) : null}

              <div className="space-y-1">
                <p className="text-lg font-bold text-primary">
                  {formatCurrency(promotion.promotionalPrice)}
                </p>
                {promotion.originalPrice ? (
                  <p className="text-xs text-muted-foreground line-through">
                    {formatCurrency(promotion.originalPrice)}
                  </p>
                ) : null}
              </div>

              <p className="text-xs text-muted-foreground">
                Válida de {formatDate(promotion.startsAt)} até{" "}
                {formatDate(promotion.endsAt)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

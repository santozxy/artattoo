"use client";

import type { Review } from "@/domains/reviews/types";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { MessageSquareQuoteIcon, StarIcon } from "lucide-react";

interface ReviewsSectionProps {
  reviews: Review[];
}

function renderStars(rating: number) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon
          key={star}
          className={`size-4 ${
            star <= rating
              ? "fill-primary text-primary"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  if (!reviews || reviews.length === 0) {
    return null;
  }

  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section
      id="reviews"
      className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700"
    >
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-primary" />
          <h2 className="font-(family-name:--font-unbounded) text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
            Avaliações
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border/50 bg-card/60 px-4 py-2 backdrop-blur-sm">
          <StarIcon className="size-5 fill-primary text-primary" />
          <span className="font-bold">{averageRating.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground">
            ({reviews.length} {reviews.length === 1 ? "avaliação" : "avaliações"})
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30"
          >
            <MessageSquareQuoteIcon className="absolute -right-4 -top-4 size-24 text-primary/5 rotate-12" />

            <div className="relative space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-foreground">
                    {review.client.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {serviceLabel[review.service] || "Serviço"}
                  </p>
                </div>
                {renderStars(review.rating)}
              </div>

              {review.comment ? (
                <p className="text-muted-foreground leading-relaxed italic">
                  &quot;{review.comment}&quot;
                </p>
              ) : (
                <p className="text-sm text-muted-foreground/60 italic">
                  Sem comentário.
                </p>
              )}

              <p className="text-xs uppercase tracking-wider text-muted-foreground/60">
                {formatDate(review.createdAt)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

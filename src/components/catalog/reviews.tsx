import { formatDate } from "@/utils/date";
import { Service, serviceLabel } from "@/utils/services";
import { StarIcon } from "lucide-react";

export interface CatalogReviewPreview {
  id: string;
  clientName: string;
  service: Service;
  rating: number;
  comment: string | null;
  createdAt: Date;
}

interface ReviewsSectionProps {
  reviews: CatalogReviewPreview[];
}

function renderStars(rating: number) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon
          key={star}
          className={`size-4 ${
            star <= rating ? "fill-primary text-primary" : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  if (!reviews.length) {
    return null;
  }

  return (
    <section className="space-y-4 rounded-3xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm">
      <div className="space-y-1">
        <h2 className="font-(family-name:--font-unbounded) text-lg uppercase tracking-[0.12em] text-primary sm:text-xl">
          Avaliações
        </h2>
        <p className="text-sm text-muted-foreground">
          Depoimentos recentes de clientes atendidos.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="space-y-3 rounded-2xl border border-border/70 bg-background/70 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {review.clientName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {serviceLabel[review.service] || "Serviço"}
                </p>
              </div>
              {renderStars(review.rating)}
            </div>

            {review.comment ? (
              <p className="text-sm leading-6 text-muted-foreground">“{review.comment}”</p>
            ) : (
              <p className="text-sm italic text-muted-foreground">Sem comentário.</p>
            )}

            <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              {formatDate(review.createdAt)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

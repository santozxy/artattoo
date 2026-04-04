import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArtistStyle, styleLabel } from "@/utils/styles";
import { getUserInitials } from "@/utils/text";
import { FlameIcon, StarIcon } from "lucide-react";

type ShowProps = "slogan" | "styles" | "catalogStatus" | "reviewsRating";

interface HeaderProps {
  ownerName: string;
  ownerImageUrl: string | null;
  studioName: string;
  slogan: string | null;
  styles: ArtistStyle[];
  reviewsAverage?: number | null;
  reviewsCount?: number;
  show?: ShowProps[];
}

export function Header({
  ownerName,
  ownerImageUrl,
  studioName,
  slogan,
  styles,
  reviewsAverage = null,
  reviewsCount = 0,
  show = ["slogan", "styles", "catalogStatus", "reviewsRating"],
}: HeaderProps) {
  const visibleStyles = styles.length
    ? styles
    : [ArtistStyle.street, ArtistStyle.oldSchool];

  const hasReviewsRating =
    show.includes("reviewsRating") &&
    typeof reviewsAverage === "number" &&
    reviewsCount > 0;

  const roundedAverage = hasReviewsRating ? Math.round(reviewsAverage) : 0;

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-linear-to-br from-card via-card to-card/80 p-4 text-foreground shadow-xl backdrop-blur-sm sm:p-8">
      <div className="absolute -left-20 top-20 h-52 w-52 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -right-24 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(#00000012_1px,transparent_1px)] bg-size-[14px_14px] opacity-40" />
      <div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-foreground/10" />

      <div className="relative space-y-4 sm:space-y-6">
        {show.includes("catalogStatus") || hasReviewsRating ? (
          <div className="flex  items-center justify-center gap-1">
            {show.includes("catalogStatus") && (
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/90">
                <FlameIcon className="size-3.5 text-primary" />
                Catálogo ativo
              </div>
            )}
            {hasReviewsRating && (
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/90">
                <div className="flex items-center gap-0.5 text-primary">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={`size-3.5 ${
                        star <= roundedAverage
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/35"
                      }`}
                    />
                  ))}
                </div>
                <span>{reviewsAverage.toFixed(1)} / 5</span>
              </div>
            )}
          </div>
        ) : null}

        <div className="grid gap-6  md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-20 w-20 border-2 border-border max-sm:h-16 max-sm:w-16">
                {ownerImageUrl ? (
                  <AvatarImage src={ownerImageUrl} alt={studioName} />
                ) : null}
                <AvatarFallback className="bg-primary/20 text-primary">
                  {getUserInitials(ownerName || studioName)}
                </AvatarFallback>
              </Avatar>
              <h1 className="font-(family-name:--font-unbounded)  font-bold  text-2xl  uppercase sm:text-4xl">
                {studioName}
              </h1>
            </div>
            {show.includes("slogan") && (
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                {slogan?.trim() ||
                  "Tinta, identidade e atitude. Um espaço para projetos autorais com influência street, old school e cultura urbana."}
              </p>
            )}
            {show.includes("styles") && (
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                {visibleStyles.map((style) => (
                  <span
                    key={style}
                    className="rounded-full border border-border/70 bg-background/65 px-3 py-1"
                  >
                    {styleLabel[style]}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

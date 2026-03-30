import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArtistStyle, styleLabel } from "@/utils/styles";
import { getUserInitials } from "@/utils/text";
import { FlameIcon } from "lucide-react";
import Link from "next/link";

type ShowProps = "artist" | "slogan" | "styles" | "catalogStatus" | "poweredBy";

interface HeaderProps {
  ownerName: string;
  ownerImageUrl: string | null;
  studioName: string;
  slogan: string | null;
  styles: ArtistStyle[];
  show?: ShowProps[];
}

export function Header({
  ownerName,
  ownerImageUrl,
  studioName,
  slogan,
  styles,
  show = ["artist", "slogan", "styles", "catalogStatus", "poweredBy"],
}: HeaderProps) {
  const visibleStyles = styles.length
    ? styles
    : [ArtistStyle.street, ArtistStyle.graffiti, ArtistStyle.oldSchool];

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-linear-to-br from-card via-card to-card/80 p-4 text-foreground shadow-xl backdrop-blur-sm sm:p-8">
      <div className="absolute -left-20 top-20 h-52 w-52 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -right-24 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(#00000012_1px,transparent_1px)] bg-size-[14px_14px] opacity-40" />
      <div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-foreground/10" />

      <div className="relative space-y-6">
        {show.includes("catalogStatus") || show.includes("poweredBy") ? (
          <div className="flex  items-center justify-between gap-1">
            {show.includes("catalogStatus") && (
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/90">
                <FlameIcon className="size-3.5 text-primary" />
                Catálogo ativo
              </div>
            )}
            {show.includes("poweredBy") && (
              <div className="flex items-center rounded-full border border-border/70 bg-background/65 px-4 py-1.5 gap-2 ">
                <p className=" font-semibold uppercase tracking-[0.2em] text-muted-foreground text-xs max-sm:hidden">
                  Powered by
                </p>
                <p className=" font-semibold uppercase tracking-[0.2em] text-muted-foreground text-xs sm:hidden">
                  by
                </p>
                <Link href="/" className="flex items-center gap-2 font-medium">
                  <span className="font-(family-name:--font-unbounded)  font-bold tracking-tight bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent">
                    Artattoo
                  </span>
                </Link>
              </div>
            )}
          </div>
        ) : null}

        <div className="grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:items-end">
          <div className="space-y-4">
            <h1 className="font-(family-name:--font-unbounded) text-3xl font-black uppercase leading-tight sm:text-5xl">
              {studioName}
            </h1>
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

          {show.includes("artist") && (
            <div className="rounded-3xl border border-border/70 bg-background/60 p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 border-2 border-border">
                  {ownerImageUrl ? (
                    <AvatarImage src={ownerImageUrl} alt={studioName} />
                  ) : null}
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {getUserInitials(ownerName || studioName)}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Artista responsável
                  </p>
                  <p className="font-(family-name:--font-unbounded) font-semibold uppercase text-foreground">
                    {ownerName || studioName}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserInitials } from "@/utils/text";
import { MapPinIcon } from "lucide-react";

interface HeaderProps {
  ownerName: string;
  ownerImageUrl: string | null;
  studioName: string;
  address: string;
}

export function Header({
  ownerName,
  ownerImageUrl,
  studioName,
  address,
}: HeaderProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-linear-to-br from-primary/95 via-primary to-primary/80 p-6 text-primary-foreground shadow-xl sm:p-8">
      <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15" />
      <div className="absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-white/10" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-linear-to-l from-white/10 to-transparent" />

      <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-primary-foreground/95">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Catálogo ativo
          </div>

          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-2 border-white/20">
              {ownerImageUrl ? (
                <AvatarImage src={ownerImageUrl} alt={studioName} />
              ) : null}
              <AvatarFallback className="bg-white/20 text-primary-foreground">
                {getUserInitials(ownerName || studioName)}
              </AvatarFallback>
            </Avatar>

            <div>
              <h1 className="text-2xl font-bold capitalize sm:text-3xl font-(family-name:--font-unbounded)">
                {studioName}
              </h1>
              <p className="mt-1 flex items-start gap-1.5 text-sm text-primary-foreground/90">
                <MapPinIcon className="mt-0.5 size-4 shrink-0" />
                {address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Budget } from "@/domains/budgets/types";
import {
  CalendarDays,
  Clock,
  DollarSign,
  Expand,
  MapPin,
  Phone,
  Ruler,
  User as UserIcon,
} from "lucide-react";
import Image from "next/image";
import { InfoCard } from "./info-card";

interface DetailsSectionProps {
  budget: Budget;
  bodyPlacement: string;
  price: string;
  weekDays: string;
  shifts: string;
  onPreviewImage: (imageUrl: string) => void;
}

export function DetailsSection({
  budget,
  bodyPlacement,
  price,
  weekDays,
  shifts,
  onPreviewImage,
}: DetailsSectionProps) {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6 rounded-xl border border-primary/20 bg-linear-to-br from-primary/10 via-primary/5 to-transparent p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Valor estimado
            </p>
            <p className="mt-1 text-2xl font-bold text-primary">{price}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <InfoCard icon={UserIcon} label="Cliente" value={budget.client.name} />
        <InfoCard
          icon={Phone}
          label="Telefone"
          value={budget.client.phone || "Não informado"}
        />
        <InfoCard icon={MapPin} label="Local do corpo" value={bodyPlacement} />
        <InfoCard
          icon={Ruler}
          label="Tamanho"
          value={budget.size ? `${budget.size} cm` : "A definir"}
        />
        <InfoCard
          icon={CalendarDays}
          label="Dias preferidos"
          value={weekDays}
        />
        <InfoCard icon={Clock} label="Turnos preferidos" value={shifts} />
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Descrição do projeto
        </h3>
        <div className="rounded-xl border border-border/50 bg-muted/30 p-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {budget.description || "Nenhuma descrição fornecida pelo cliente."}
          </p>
        </div>
      </div>

      {budget.referenceImages?.length ? (
        <div className="mt-6">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Referências ({budget.referenceImages.length})
          </h3>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {budget.referenceImages.map((imageUrl, index) => (
              <button
                key={imageUrl}
                type="button"
                onClick={() => onPreviewImage(imageUrl)}
                className="group relative aspect-square overflow-hidden rounded-lg border border-border/50 bg-muted/30 transition-all hover:border-primary/50 hover:ring-2 hover:ring-primary/20"
              >
                <Image
                  src={imageUrl}
                  alt={`Referência ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                  <Expand className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span>
          Criado em{" "}
          {budget.createdAt.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
        <span>
          Atualizado em{" "}
          {(budget.updatedAt || budget.createdAt).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}

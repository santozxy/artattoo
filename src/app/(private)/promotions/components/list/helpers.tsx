import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { Promotion } from "@/domains/promotions/types";
import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/text";

function getPromotionStatus(promotion: Promotion) {
  const now = new Date();

  if (!promotion.active) {
    return {
      label: "Inativa",
      variant: "secondary" as const,
    };
  }

  if (promotion.startsAt > now) {
    return {
      label: "Agendada",
      variant: "outline" as const,
    };
  }

  if (promotion.endsAt < now) {
    return {
      label: "Expirada",
      variant: "destructive" as const,
    };
  }

  return {
    label: "Ativa",
    variant: "success" as const,
  };
}

export const columns: ColumnDef<Promotion>[] = [
  {
    key: "title",
    header: "Promoção",
    className: "w-56 max-w-56",
    primary: true,
    render: (value, row) => (
      <div className="min-w-0 space-y-1">
        <p className="truncate font-medium">{String(value || "-")}</p>
        {row.description && (
          <p className="line-clamp-2 wrap-break-word text-xs text-muted-foreground">
            {row.description}
          </p>
        )}
      </div>
    ),
  },
  {
    key: "startsAt",
    header: "Período",
    className: "w-52 max-w-52 whitespace-nowrap",
    render: (value, row) => {
      const startsAt = value as Date;
      return `${formatDate(startsAt)} - ${formatDate(row.endsAt)}`;
    },
  },
  {
    key: "promotionalPrice",
    header: "Preço",
    className: "w-32 max-w-32",
    render: (value, row) => {
      const promotionalPrice = value as number;
      return (
        <div className="space-y-1">
          <p className="font-semibold text-primary">
            {formatCurrency(promotionalPrice)}
          </p>
          {row.originalPrice ? (
            <p className="text-xs text-muted-foreground line-through">
              {formatCurrency(row.originalPrice)}
            </p>
          ) : null}
        </div>
      );
    },
  },
  {
    key: "active",
    header: "Status",
    isStatus: true,
    className: "w-28 max-w-28",
    render: (_, row) => {
      const status = getPromotionStatus(row);

      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
];

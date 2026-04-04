import { ColumnDef } from "@/components/ui/data-table";
import { Review } from "@/domains/reviews/types";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { StarIcon } from "lucide-react";

export const columns: ColumnDef<Review>[] = [
  {
    key: "client.name",
    header: "Cliente",
    className: "w-48 max-w-48",
    primary: true,
    render: (_, row) => (
      <div className="space-y-1">
        <p className="font-medium">{row.client.name}</p>
        <p className="text-xs text-muted-foreground">
          {serviceLabel[row.service] || "Serviço"}
        </p>
      </div>
    ),
  },
  {
    key: "rating",
    header: "Nota",
    className: "w-40 max-w-40",
    render: (_, row) => (
      <div className="flex items-center gap-1.5">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon
              key={star}
              className={`size-3.5 ${
                star <= row.rating
                  ? "fill-primary text-primary"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">{row.rating}/5</span>
      </div>
    ),
  },
  {
    key: "comment",
    header: "Comentário",
    className: "w-64 max-w-64",
    render: (_, row) => (
      <p className="line-clamp-2 text-sm text-muted-foreground">
        {row.comment || "Sem comentário"}
      </p>
    ),
    hideOnMobile: true,
  },
  {
    key: "createdAt",
    header: "Data",
    className: "w-36 max-w-36 whitespace-nowrap",
    render: (_, row) => formatDate(row.createdAt),
  },
];

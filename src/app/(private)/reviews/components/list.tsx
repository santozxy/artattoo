"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ColumnDef, DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { RefreshButton } from "@/components/ui/refresh-button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { deleteReview } from "@/domains/reviews/actions";
import { getReviews } from "@/domains/reviews/client";
import { Review } from "@/domains/reviews/types";
import { useList } from "@/hooks/use-list";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { SearchIcon, StarIcon, Trash2Icon } from "lucide-react";
import { useMemo, useState } from "react";

interface ReviewsListProps {
  studioId: string;
}

export function ReviewsList({ studioId }: ReviewsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const { items, isLoading, refetch, isRefetching } = useList({
    queryKey: queryKeys.reviews.list({ studioId }),
    queryFn: () => getReviews(studioId),
  });

  const { mutateAsync: mutateDelete, isPending: isDeleting } = useServerAction<{
    reviewId: string;
  }>({
    mutationFn: (data) => deleteReview(studioId, data.reviewId),
    onSuccess: async () => {
      await refetchQuery(queryKeys.reviews.lists());
    },
  });

  const columns: ColumnDef<Review>[] = [
    {
      key: "clientName",
      header: "Cliente",
      primary: true,
      render: (value, row) => (
        <div className="space-y-1">
          <p className="font-medium">{String(value || "-")}</p>
          <p className="text-xs text-muted-foreground">
            {serviceLabel[row.service] || "Serviço"}
          </p>
        </div>
      ),
    },
    {
      key: "rating",
      header: "Nota",
      render: (value) => (
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                className={`size-3.5 ${
                  star <= Number(value)
                    ? "fill-primary text-primary"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {Number(value || 0)}/5
          </span>
        </div>
      ),
    },
    {
      key: "comment",
      header: "Comentário",
      className: "max-w-64",
      render: (value) => (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {String(value || "Sem comentário")}
        </p>
      ),
      hideOnMobile: true,
    },
    {
      key: "createdAt",
      header: "Data",
      render: (value) => formatDate(value as Date),
    },
  ];

  const filteredReviews = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return items;
    }

    return items.filter((review) => {
      const inClient = review.clientName
        .toLowerCase()
        .includes(normalizedQuery);
      const inComment = (review.comment || "")
        .toLowerCase()
        .includes(normalizedQuery);
      const inService = (serviceLabel[review.service] || "")
        .toLowerCase()
        .includes(normalizedQuery);

      return inClient || inComment || inService;
    });
  }, [items, searchQuery]);

  const isMutating = isDeleting;

  const handleDelete = async (review: Review) => {
    const confirmed = window.confirm(
      "Deseja remover esta avaliação? Esta ação não pode ser desfeita.",
    );

    if (!confirmed) return;

    await mutateDelete({ reviewId: review.id });
  };

  return (
    <Card>
      <CardHeader className="space-y-1">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Avaliações recebidas</CardTitle>
            <CardDescription>
              Exclua avaliações da sua base quando necessário.
            </CardDescription>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Pesquisar avaliação"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              icon={<SearchIcon className="h-4 w-4" />}
            />
            <RefreshButton onRefresh={refetch} isRefreshing={isRefetching} />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-120 pr-4">
          <DataTable<Review>
            data={filteredReviews}
            columns={columns}
            loading={isLoading}
            getRowKey={(row) => row.id}
            emptyMessage="Nenhuma avaliação recebida ainda"
            actions={(review) => (
              <Button
                size="icon"
                variant="outline"
                title="Remover avaliação"
                onClick={() => handleDelete(review)}
                disabled={isMutating}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

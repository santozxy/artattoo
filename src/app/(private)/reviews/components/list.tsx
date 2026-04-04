"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { RefreshButton } from "@/components/ui/refresh-button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getReviews } from "@/domains/reviews/client";
import { Review } from "@/domains/reviews/types";
import { useList } from "@/hooks/use-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { serviceLabel } from "@/utils/services";
import { SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { DeleteReviewDialog } from "./delete";
import { columns } from "./helpers";

interface ReviewsListProps {
  studioId: string;
}

export function ReviewsList({ studioId }: ReviewsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const { items, isLoading, refetch, isRefetching } = useList({
    queryKey: queryKeys.reviews.list({ studioId }),
    queryFn: () => getReviews(studioId),
  });

  const filteredReviews = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return items;
    }

    return items.filter((review) => {
      const inClient = review.client.name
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
            loadingActionsCount={1}
            actionsClassName="w-16"
            getRowKey={(row) => row.id}
            emptyMessage="Nenhuma avaliação recebida ainda"
            actions={(review) => (
              <DeleteReviewDialog studioId={studioId} review={review} />
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

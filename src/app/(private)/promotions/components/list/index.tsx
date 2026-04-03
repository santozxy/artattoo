"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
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
import { getPromotions } from "@/domains/promotions/client";
import { Promotion } from "@/domains/promotions/types";
import { useList } from "@/hooks/use-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DeletePromotion, UpdatePromotion } from "../form";
import { columns } from "./helpers";

interface PromotionsListProps {
  studioId: string;
}

export function PromotionsList({ studioId }: PromotionsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const { items, isLoading, refetch, isRefetching } = useList({
    queryKey: queryKeys.promotions.list({ studioId }),
    queryFn: () => getPromotions(studioId),
  });

  const filteredPromotions = useMemo(() => {
    if (!items) return [];

    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return items;

    return items.filter((promotion) => {
      const inTitle = promotion.title.toLowerCase().includes(normalizedQuery);
      const inDescription = (promotion.description || "")
        .toLowerCase()
        .includes(normalizedQuery);

      return inTitle || inDescription;
    });
  }, [items, searchQuery]);

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex flex-col gap-1">
            <CardTitle>Promoções</CardTitle>
            <CardDescription>
              Promoções ativas aparecem automaticamente no catálogo público.
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Pesquisar promoção"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
            <RefreshButton onRefresh={refetch} isRefreshing={isRefetching} />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-120 pr-4">
          <DataTable<Promotion>
            data={filteredPromotions}
            columns={columns}
            loading={isLoading}
            getRowKey={(row) => row.id}
            emptyMessage="Nenhuma promoção cadastrada"
            actions={(promotion) => (
              <>
                <SheetForm
                  title="Editar promoção"
                  description="Atualize os dados da promoção"
                  formComponent={UpdatePromotion}
                  formProps={{ studioId, promotion }}
                  isEdit
                />
                <DeletePromotion studioId={studioId} promotion={promotion} />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Loading() {
  return (
    <Card>
      <CardHeader className="flex max-sm:flex-col flex-row items-center justify-between max-sm:gap-6">
        <CardTitle>Faturamento Anual</CardTitle>
        <div className="flex items-center space-x-2">
          <Select disabled defaultValue="">
            <SelectTrigger className="w-25">
              <SelectValue placeholder="Ano" />
            </SelectTrigger>
          </Select>
          <Tabs defaultValue="area">
            <TabsList className="grid w-40 grid-cols-2">
              <TabsTrigger value="area">Area</TabsTrigger>
              <TabsTrigger value="bar">Barras</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ScrollArea className="h-full w-full">
          <div className="h-96">
            <Skeleton className="h-full w-full" />
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

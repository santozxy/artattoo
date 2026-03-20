"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMemo } from "react";

interface SelectYearProps {
  userCreatedAt: Date;
  value: number;
  onChange: (year: number) => void;
}

export function SelectYear({
  userCreatedAt,
  value,
  onChange,
}: SelectYearProps) {
  const currentYear = new Date().getFullYear();
  const startYear = new Date(userCreatedAt).getFullYear();

  const availableYears = useMemo(() => {
    const years: number[] = [];
    for (let y = currentYear; y >= startYear; y--) {
      years.push(y);
    }
    return years;
  }, [currentYear, startYear]);

  return (
    <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
      <SelectTrigger className="w-28 h-10">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {availableYears.map((year) => (
          <SelectItem key={year} value={String(year)}>
            {year}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

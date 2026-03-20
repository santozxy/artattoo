"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMemo } from "react";

interface SelectMonthProps {
  userCreatedAt: Date;
  selectedYear: number;
  value: number;
  onChange: (month: number) => void;
}

export function SelectMonth({
  userCreatedAt,
  selectedYear,
  value,
  onChange,
}: SelectMonthProps) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth()

  const createdDate = new Date(userCreatedAt);
  const startYear = createdDate.getFullYear();
  const startMonth = createdDate.getMonth() 

  const availableMonths = useMemo(() => {
    let start = 0;
    let end = 11;

    if (selectedYear === startYear) {
      start = startMonth;
    }

    if (selectedYear === currentYear) {
      end = currentMonth;
    }

    const months: number[] = [];
    for (let m = start; m <= end; m++) {
      months.push(m);
    }

    return months;
  }, [selectedYear, startYear, startMonth, currentYear, currentMonth]);

  const monthLabels = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  return (
    <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
      <SelectTrigger className="w-36 h-10">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {availableMonths.map((month) => (
          <SelectItem key={month} value={String(month)}>
            {monthLabels[month]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

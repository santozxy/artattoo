import { UsageStatus } from "@/domains/limits/types";
import {
  Calendar,
  FileText,
  MessageCircle,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

export function getUsagePercentage(
  used: number,
  limit: number,
  isUnlimited: boolean,
) {
  if (isUnlimited || limit <= 0) return 0;
  return Math.min(100, Math.round((used / limit) * 100));
}

export function getProgressColor(percentage: number, exceeded: boolean) {
  if (exceeded) return "text-destructive";
  if (percentage >= 80) return "text-warning";
  return "text-success";
}

export function getResources(usage: UsageStatus) {
  return [
    {
      key: "budgets",
      label: "Orçamentos",
      icon: FileText,
      value: usage.budgets,
      accentColor: "bg-info/20 border border-info",
    },
    {
      key: "appointments",
      label: "Agendamentos",
      icon: Calendar,
      value: usage.appointments,
      accentColor: "bg-warning/20 border border-warning",
    },
    {
      key: "clients",
      label: "Clientes",
      icon: Users,
      value: usage.clients,
      accentColor: "bg-success/20 border border-success",
    },
  ];
}

export function getFeatures(usage: UsageStatus) {
  return [
    {
      key: "expenses",
      label: "Controle de despesas",
      icon: Wallet,
      active: usage.expenses,
    },
    {
      key: "whatsapp",
      label: "Integração WhatsApp",
      icon: MessageCircle,
      active: usage.whatsapp,
    },
    {
      key: "ai",
      label: "IA (preço e resumo)",
      icon: Sparkles,
      active: usage.ai,
    },
  ];
}

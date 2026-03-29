import { Appointment } from "@/domains/appointments/types";
import { Expense } from "@/domains/expenses/types";
import {
    ReportFilters,
    ReportKpis,
    ReportMonthlyPoint,
    ReportMovement,
} from "@/domains/reports/types";

const monthLabels = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export function normalizeFilters(filters: ReportFilters): ReportFilters {
  const normalizedYear = Number.isFinite(filters.year)
    ? filters.year
    : new Date().getFullYear();

  if (filters.month === "all") {
    return {
      year: normalizedYear,
      month: "all",
    };
  }

  const normalizedMonth = Math.min(12, Math.max(1, Number(filters.month) || 1));

  return {
    year: normalizedYear,
    month: normalizedMonth,
  };
}

export function isDateInPeriod(date: Date, filters: ReportFilters) {
  if (date.getFullYear() !== filters.year) {
    return false;
  }

  if (filters.month === "all") {
    return true;
  }

  return date.getMonth() + 1 === filters.month;
}

export function getPeriodLabel(filters: ReportFilters) {
  if (filters.month === "all") {
    return `Ano de ${filters.year}`;
  }

  return `${monthLabels[filters.month - 1]} de ${filters.year}`;
}

export function buildMonthly(
  appointments: Appointment[],
  expenses: Expense[],
  filters: ReportFilters,
): ReportMonthlyPoint[] {
  const monthIndexes =
    filters.month === "all"
      ? Array.from({ length: 12 }, (_, i) => i)
      : [filters.month - 1];

  return monthIndexes.map((monthIndex) => {
    const revenue = appointments
      .filter(
        (appointment) =>
          appointment.status === "completed" &&
          appointment.date.getMonth() === monthIndex,
      )
      .reduce((acc, appointment) => acc + (appointment.price ?? 0), 0);

    const expensesTotal = expenses
      .filter((expense) => expense.date.getMonth() === monthIndex)
      .reduce((acc, expense) => acc + expense.amount, 0);

    return {
      monthIndex,
      monthLabel: monthLabels[monthIndex],
      revenue,
      expenses: expensesTotal,
      profit: revenue - expensesTotal,
    };
  });
}

export function buildMovements(
  appointments: Appointment[],
  expenses: Expense[],
): ReportMovement[] {
  const appointmentRows: ReportMovement[] = appointments.map((appointment) => ({
    id: `appointment-${appointment.id}`,
    date: appointment.date,
    type: "appointment",
    description: appointment.service
      ? `Sessão ${appointment.service}`
      : "Sessão agendada",
    client: appointment.client.name,
    status: appointment.status,
    amount: appointment.price ?? 0,
  }));

  const expenseRows: ReportMovement[] = expenses.map((expense) => ({
    id: `expense-${expense.id}`,
    date: expense.date,
    type: "expense",
    description: expense.name,
    client: "-",
    status: expense.type,
    amount: expense.amount * -1,
  }));

  return [...appointmentRows, ...expenseRows]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 300);
}

export function getFileSuffix(filters: ReportFilters) {
  if (filters.month === "all") {
    return `${filters.year}`;
  }

  return `${filters.year}_${String(filters.month).padStart(2, "0")}`;
}

export function getMovementStatusLabel(status: string) {
  const dictionary: Record<string, string> = {
    scheduled: "Agendado",
    completed: "Concluído",
    canceled: "Cancelado",
    fixed: "Fixa",
    variable: "Variável",
  };

  return dictionary[status] ?? status;
}

export function hasSufficientReportData(report: {
  movements?: unknown[];
  monthly?: Array<{
    revenue?: number;
    expenses?: number;
    profit?: number;
  }>;
  kpis?: Partial<ReportKpis>;
}) {
  const movementsLength = Array.isArray(report.movements)
    ? report.movements.length
    : 0;

  const monthlyHasActivity = Array.isArray(report.monthly)
    ? report.monthly.some((point) => {
        const revenue = point.revenue ?? 0;
        const expenses = point.expenses ?? 0;
        const profit = point.profit ?? 0;
        return revenue !== 0 || expenses !== 0 || profit !== 0;
      })
    : false;

  const revenue = report.kpis?.revenue ?? 0;
  const expenses = report.kpis?.expenses ?? 0;
  const profit = report.kpis?.profit ?? 0;
  const averageTicket = report.kpis?.averageTicket ?? 0;
  const appointmentsTotal = report.kpis?.appointmentsTotal ?? 0;
  const appointmentsCompleted = report.kpis?.appointmentsCompleted ?? 0;
  const appointmentsScheduled = report.kpis?.appointmentsScheduled ?? 0;
  const appointmentsCanceled = report.kpis?.appointmentsCanceled ?? 0;
  const budgetsTotal = report.kpis?.budgetsTotal ?? 0;
  const clientsTotal = report.kpis?.clientsTotal ?? 0;

  const financialHasActivity =
    Math.abs(revenue) > 0 ||
    Math.abs(expenses) > 0 ||
    Math.abs(profit) > 0 ||
    Math.abs(averageTicket) > 0;

  const operationalHasActivity =
    appointmentsTotal > 0 ||
    appointmentsCompleted > 0 ||
    appointmentsScheduled > 0 ||
    appointmentsCanceled > 0 ||
    budgetsTotal > 0 ||
    clientsTotal > 0;

  return (
    movementsLength > 0 ||
    monthlyHasActivity ||
    financialHasActivity ||
    operationalHasActivity
  );
}

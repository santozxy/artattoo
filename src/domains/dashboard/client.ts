"use client";
import { getAppointments } from "../appointments/client";
import { Appointment } from "../appointments/types";
import { getBudgets } from "../budgets/client";
import { Budget } from "../budgets/types";
import { getClients } from "../clients/client";
import { Client } from "../clients/types";
import { getExpenses } from "../expenses/client";
import { Expense } from "../expenses/types";
import { OverviewMetric, OverviewPeriod, OverviewSection } from "./types";

export async function getAnnualGains(userId: string, year: number) {
  try {
    const appointments = await getAppointments(userId, "completed", year);
    const expenses = await getExpenses(userId, undefined, year);

    const monthNames = [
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

    const data = monthNames.map((month, index) => {
      const monthNumber = index + 1;

      // ✅ Faturamento
      const monthAppointments = appointments.filter(
        (appointment) => appointment.date.getMonth() + 1 === monthNumber,
      );

      const revenue = monthAppointments.reduce((acc: number, appointment) => {
        if (appointment.price !== undefined) {
          return acc + (appointment.price || 0);
        }
        return acc;
      }, 0);

      // ✅ Despesas
      const monthExpenses = expenses.filter(
        (expense) => expense.date.getMonth() + 1 === monthNumber,
      );

      const totalExpenses = monthExpenses.reduce(
        (acc: number, expense) => acc + expense.amount,
        0,
      );

      // ✅ Lucro
      const profit = revenue - totalExpenses;

      return {
        month,
        revenue,
        expenses: totalExpenses,
        profit,
      };
    });

    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao buscar faturamento");
  }
}

function sumRevenue(appointments: Appointment[]) {
  return appointments.reduce((acc, appointment) => {
    return acc + (appointment.price ?? 0);
  }, 0);
}

function sumExpenses(expenses: Expense[]) {
  return expenses.reduce((acc, expense) => acc + expense.amount, 0);
}

function countByMonth<T>(
  items: T[],
  getDate: (item: T) => Date,
  month: number,
  year: number,
) {
  return items.filter((item) => {
    const date = getDate(item);
    return date.getMonth() === month && date.getFullYear() === year;
  }).length;
}

function countByYear<T>(items: T[], getDate: (item: T) => Date, year: number) {
  return items.filter((item) => getDate(item).getFullYear() === year).length;
}

function calculatePercentageChange(current: number, previous: number) {
  if (previous === 0) {
    return current === 0 ? 0 : 100;
  }

  return ((current - previous) / Math.abs(previous)) * 100;
}

function createMetric(current: number, previous: number): OverviewMetric {
  return {
    current,
    previous,
    change: calculatePercentageChange(current, previous),
  };
}

function filterAppointmentsByMonth(
  appointments: Appointment[],
  month: number,
  year: number,
) {
  return appointments.filter(
    (appointment) =>
      appointment.date.getMonth() === month &&
      appointment.date.getFullYear() === year,
  );
}

export async function getDashboardOverview(
  userId: string,
  period: OverviewPeriod,
): Promise<OverviewSection> {
  try {
    const now = new Date();
    const currentYear = now.getFullYear();
    const previousYear = currentYear - 1;
    const currentMonth = now.getMonth();
    const previousMonthDate = new Date(currentYear, currentMonth - 1, 1);
    const previousMonth = previousMonthDate.getMonth();
    const previousMonthYear = previousMonthDate.getFullYear();

    if (period === "month") {
      const [
        currentYearAppointments,
        previousYearAppointments,
        clients,
        budgets,
        currentMonthExpenses,
        previousMonthExpenses,
      ] = await Promise.all([
        getAppointments(userId, "completed", currentYear),
        previousMonthYear === currentYear
          ? Promise.resolve<Appointment[]>([])
          : getAppointments(userId, "completed", previousYear),
        getClients(userId),
        getBudgets(userId),
        getExpenses(userId, currentMonth, currentYear),
        getExpenses(userId, previousMonth, previousMonthYear),
      ]);

      const currentMonthAppointments = filterAppointmentsByMonth(
        currentYearAppointments,
        currentMonth,
        currentYear,
      );

      const previousMonthAppointmentsSource =
        previousMonthYear === currentYear
          ? currentYearAppointments
          : previousYearAppointments;

      const previousMonthAppointments = filterAppointmentsByMonth(
        previousMonthAppointmentsSource,
        previousMonth,
        previousMonthYear,
      );

      const monthRevenueCurrent = sumRevenue(currentMonthAppointments);
      const monthRevenuePrevious = sumRevenue(previousMonthAppointments);
      const monthClientsCurrent = countByMonth(
        clients,
        (client: Client) => client.createdAt,
        currentMonth,
        currentYear,
      );
      const monthClientsPrevious = countByMonth(
        clients,
        (client: Client) => client.createdAt,
        previousMonth,
        previousMonthYear,
      );
      const monthBudgetsCurrent = countByMonth(
        budgets,
        (budget: Budget) => budget.createdAt,
        currentMonth,
        currentYear,
      );
      const monthBudgetsPrevious = countByMonth(
        budgets,
        (budget: Budget) => budget.createdAt,
        previousMonth,
        previousMonthYear,
      );
      const monthExpensesCurrent = sumExpenses(currentMonthExpenses);
      const monthExpensesPrevious = sumExpenses(previousMonthExpenses);

      return {
        clients: createMetric(monthClientsCurrent, monthClientsPrevious),
        budgets: createMetric(monthBudgetsCurrent, monthBudgetsPrevious),
        gains: createMetric(monthRevenueCurrent, monthRevenuePrevious),
        expenses: createMetric(monthExpensesCurrent, monthExpensesPrevious),
      };
    }

    const [
      currentYearAppointments,
      previousYearAppointments,
      clients,
      budgets,
      currentYearExpenses,
      previousYearExpenses,
    ] = await Promise.all([
      getAppointments(userId, "completed", currentYear),
      getAppointments(userId, "completed", previousYear),
      getClients(userId),
      getBudgets(userId),
      getExpenses(userId, undefined, currentYear),
      getExpenses(userId, undefined, previousYear),
    ]);

    const yearRevenueCurrent = sumRevenue(currentYearAppointments);
    const yearRevenuePrevious = sumRevenue(previousYearAppointments);
    const yearClientsCurrent = countByYear(
      clients,
      (client: Client) => client.createdAt,
      currentYear,
    );
    const yearClientsPrevious = countByYear(
      clients,
      (client: Client) => client.createdAt,
      previousYear,
    );
    const yearBudgetsCurrent = countByYear(
      budgets,
      (budget: Budget) => budget.createdAt,
      currentYear,
    );
    const yearBudgetsPrevious = countByYear(
      budgets,
      (budget: Budget) => budget.createdAt,
      previousYear,
    );
    const yearExpensesCurrent = sumExpenses(currentYearExpenses);
    const yearExpensesPrevious = sumExpenses(previousYearExpenses);

    return {
      clients: createMetric(yearClientsCurrent, yearClientsPrevious),
      budgets: createMetric(yearBudgetsCurrent, yearBudgetsPrevious),
      gains: createMetric(yearRevenueCurrent, yearRevenuePrevious),
      expenses: createMetric(yearExpensesCurrent, yearExpensesPrevious),
    };
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao buscar overview do dashboard");
  }
}

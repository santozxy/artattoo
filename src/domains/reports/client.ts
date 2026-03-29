"use client";
import { formatDate } from "@/utils/date";
import {
  buildMonthly,
  buildMovements,
  getFileSuffix,
  getMovementStatusLabel,
  getPeriodLabel,
  isDateInPeriod,
  normalizeFilters,
} from "@/utils/reports";
import { formatCurrency } from "@/utils/text";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { getAppointments } from "../appointments/client";
import { getBudgets } from "../budgets/client";
import { getClients } from "../clients/client";
import { getExpenses } from "../expenses/client";
import { Report, ReportFilters, ReportIdentity } from "./types";

export async function getReportData(
  userId: string,
  filters: ReportFilters,
): Promise<Report> {
  const normalizedFilters = normalizeFilters(filters);
  const monthIndex =
    normalizedFilters.month === "all" ? undefined : normalizedFilters.month - 1;

  const [appointmentsByYear, expensesByPeriod, budgets, clients] =
    await Promise.all([
      getAppointments(userId, undefined, normalizedFilters.year),
      getExpenses(userId, monthIndex, normalizedFilters.year),
      getBudgets(userId),
      getClients(userId),
    ]);

  const appointmentsInPeriod = appointmentsByYear.filter((appointment) =>
    isDateInPeriod(appointment.date, normalizedFilters),
  );

  const budgetsInPeriod = budgets.filter((budget) =>
    isDateInPeriod(budget.createdAt, normalizedFilters),
  );

  const clientsInPeriod = clients.filter((client) =>
    isDateInPeriod(client.createdAt, normalizedFilters),
  );

  const appointmentsCompleted = appointmentsInPeriod.filter(
    (appointment) => appointment.status === "completed",
  );
  const appointmentsScheduled = appointmentsInPeriod.filter(
    (appointment) => appointment.status === "scheduled",
  );
  const appointmentsCanceled = appointmentsInPeriod.filter(
    (appointment) => appointment.status === "canceled",
  );

  const revenue = appointmentsCompleted.reduce(
    (acc, appointment) => acc + (appointment.price ?? 0),
    0,
  );
  const expenses = expensesByPeriod.reduce(
    (acc, expense) => acc + expense.amount,
    0,
  );
  const profit = revenue - expenses;
  const averageTicket =
    appointmentsCompleted.length > 0
      ? revenue / appointmentsCompleted.length
      : 0;

  return {
    filters: normalizedFilters,
    periodLabel: getPeriodLabel(normalizedFilters),
    generatedAt: new Date(),
    kpis: {
      revenue,
      expenses,
      profit,
      averageTicket,
      appointmentsTotal: appointmentsInPeriod.length,
      appointmentsCompleted: appointmentsCompleted.length,
      appointmentsScheduled: appointmentsScheduled.length,
      appointmentsCanceled: appointmentsCanceled.length,
      budgetsTotal: budgetsInPeriod.length,
      clientsTotal: clientsInPeriod.length,
    },
    monthly: buildMonthly(
      appointmentsByYear,
      expensesByPeriod,
      normalizedFilters,
    ),
    movements: buildMovements(appointmentsInPeriod, expensesByPeriod),
  };
}

export function exportReportToExcel(report: Report, identity: ReportIdentity) {
  const workbook = XLSX.utils.book_new();

  const summaryRows = [
    ["Estúdio", identity.studioName],
    ["Responsável", identity.ownerName],
    ["Período", report.periodLabel],
    ["Gerado em", formatDate(report.generatedAt, "dd/MM/yyyy HH:mm")],
    [],
    ["Faturamento", report.kpis.revenue],
    ["Despesas", report.kpis.expenses],
    ["Lucro", report.kpis.profit],
    ["Ticket médio", report.kpis.averageTicket],
    ["Agendamentos totais", report.kpis.appointmentsTotal],
    ["Agendamentos concluídos", report.kpis.appointmentsCompleted],
    ["Agendamentos agendados", report.kpis.appointmentsScheduled],
    ["Agendamentos cancelados", report.kpis.appointmentsCanceled],
    ["Orçamentos", report.kpis.budgetsTotal],
    ["Clientes novos", report.kpis.clientsTotal],
  ];

  const monthlyRows = report.monthly.map((item) => ({
    Mes: item.monthLabel,
    Faturamento: item.revenue,
    Despesas: item.expenses,
    Lucro: item.profit,
  }));

  const movementRows = report.movements.map((item) => ({
    Data: formatDate(item.date, "dd/MM/yyyy HH:mm"),
    Tipo: item.type === "appointment" ? "Agendamento" : "Despesa",
    Descricao: item.description,
    Cliente: item.client,
    Status: item.status,
    Valor: item.amount,
  }));

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.aoa_to_sheet(summaryRows),
    "Resumo",
  );
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(monthlyRows),
    "Mensal",
  );
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(movementRows),
    "Movimentacoes",
  );

  XLSX.writeFile(workbook, `relatorio_${getFileSuffix(report.filters)}.xlsx`);
}

export function exportReportToPdf(report: Report, identity: ReportIdentity) {
  const pdf = new jsPDF({ unit: "pt", format: "a4" });

  pdf.setFontSize(16);
  pdf.text("Relatório de desempenho", 40, 48);

  pdf.setFontSize(10);
  pdf.text(`Estúdio: ${identity.studioName}`, 40, 70);
  pdf.text(`Responsável: ${identity.ownerName}`, 40, 84);
  pdf.text(`Período: ${report.periodLabel}`, 40, 98);
  pdf.text(
    `Gerado em: ${formatDate(report.generatedAt, "dd/MM/yyyy HH:mm")}`,
    40,
    112,
  );

  autoTable(pdf, {
    startY: 128,
    head: [["Indicador", "Valor"]],
    body: [
      ["Faturamento", formatCurrency(report.kpis.revenue)],
      ["Despesas", formatCurrency(report.kpis.expenses)],
      ["Lucro", formatCurrency(report.kpis.profit)],
      ["Ticket médio", formatCurrency(report.kpis.averageTicket)],
      ["Agendamentos totais", String(report.kpis.appointmentsTotal)],
      ["Agendamentos concluídos", String(report.kpis.appointmentsCompleted)],
      ["Agendamentos agendados", String(report.kpis.appointmentsScheduled)],
      ["Agendamentos cancelados", String(report.kpis.appointmentsCanceled)],
      ["Orçamentos", String(report.kpis.budgetsTotal)],
      ["Clientes novos", String(report.kpis.clientsTotal)],
    ],
    styles: { fontSize: 9 },
    headStyles: { fillColor: [30, 41, 59] },
  });

  autoTable(pdf, {
    startY: (pdf as jsPDF & { lastAutoTable?: { finalY: number } })
      .lastAutoTable?.finalY
      ? ((pdf as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
          ?.finalY ?? 0) + 16
      : 380,
    head: [["Data", "Tipo", "Descrição", "Status", "Valor"]],
    body: report.movements
      .slice(0, 60)
      .map((movement) => [
        formatDate(movement.date, "dd/MM/yyyy HH:mm"),
        movement.type === "appointment" ? "Agendamento" : "Despesa",
        movement.description,
        getMovementStatusLabel(movement.status),
        formatCurrency(movement.amount),
      ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [30, 41, 59] },
  });

  pdf.save(`relatorio_${getFileSuffix(report.filters)}.pdf`);
}

export async function getResume(report: Report, identity: ReportIdentity) {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        report,
        identity,
      }),
    });

    if (!response.ok) {
      throw new Error("Falha ao gerar resumo com IA");
    }

    const data = await response.json();
    return data.summary as string;
  } catch (error) {
    console.error("Error: ", error);
    throw new Error("Erro ao buscar resumo do relatório");
  }
}

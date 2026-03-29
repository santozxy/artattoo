export type ReportMonth = "all" | number;

export interface ReportFilters {
	year: number;
	month: ReportMonth;
}

export interface ReportKpis {
	revenue: number;
	expenses: number;
	profit: number;
	averageTicket: number;
	appointmentsTotal: number;
	appointmentsCompleted: number;
	appointmentsScheduled: number;
	appointmentsCanceled: number;
	budgetsTotal: number;
	clientsTotal: number;
}

export interface ReportMovement {
	id: string;
	date: Date;
	type: "appointment" | "expense";
	description: string;
	client: string;
	status: string;
	amount: number;
}

export interface ReportMonthlyPoint {
	monthIndex: number;
	monthLabel: string;
	revenue: number;
	expenses: number;
	profit: number;
}

export interface Report {
	filters: ReportFilters;
	periodLabel: string;
	generatedAt: Date;
	kpis: ReportKpis;
	monthly: ReportMonthlyPoint[];
	movements: ReportMovement[];
}

export interface ReportIdentity {
	ownerName: string;
	studioName: string;
}

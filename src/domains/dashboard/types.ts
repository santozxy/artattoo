export interface OverviewMetric {
	current: number;
	previous: number;
	change: number;
}

export type OverviewPeriod = "month" | "year";

export interface OverviewSection {
	clients: OverviewMetric;
	budgets: OverviewMetric;
	gains: OverviewMetric;
	expenses: OverviewMetric;
}

export interface DashboardOverview {
	month: OverviewSection;
	year: OverviewSection;
}

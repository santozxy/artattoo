export type BudgetStatus = "pending" | "approved" | "rejected" | "canceled";

export type PreferredShift =
  | "morning"
  | "afternoon"
  | "evening"
  | "night"
  | "flexible";

export type WeekDay =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface BudgetSize {
  widthCm: number;
  heightCm: number;
}

export interface BudgetAvailability {
  preferredShifts: PreferredShift[];
  preferredWeekDays?: WeekDay[];
  notes?: string;
}

export interface Budget {
  id: string;
  status: BudgetStatus;
  bodyPlacement: string;
  style?: string;
  description?: string;
  size: BudgetSize;
  referenceImages: string[];
  availability: BudgetAvailability;
  amount: number;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateBudget {
  title: string;
  clientName: string;
  clientPhone?: string;
  bodyPlacement: string;
  style?: string;
  description?: string;
  size: BudgetSize;
  referenceImages: string[];
  availability: BudgetAvailability;
  amount: number;
  status?: BudgetStatus;
}

export interface UpdateBudget {
  id: string;
  title?: string;
  clientName?: string;
  clientPhone?: string;
  bodyPlacement?: string;
  style?: string;
  description?: string;
  size?: BudgetSize;
  referenceImages?: string[];
  availability?: BudgetAvailability;
  amount?: number;
  status?: BudgetStatus;
}

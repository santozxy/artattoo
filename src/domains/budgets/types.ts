import { CreateClient } from "../clients/types";

export type BudgetStatus = "pending" | "approved" | "rejected" | "canceled";
export type BudgetType = "tattoo" | "piercing" | "other";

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

export type BodyPlacement =
  | "arm" // braço
  | "leg" // perna
  | "back" // costas
  | "chest" // peito
  | "stomach" // barriga
  | "neck" // pescoço
  | "face" // rosto
  | "head" // cabeça
  | "hand" // mão
  | "foot" // pé
  | "rib" // costela
  | "shoulder" // ombro
  | "waist" // cintura
  | "other"; // outra parte do corpo

export interface Budget {
  id: string;
  status: BudgetStatus;
  bodyPlacement: BodyPlacement;
  referenceImages: string[];
  width: number; // largura da tatuagem em cm, se aplicável
  height: number; // altura da tatuagem em cm, se aplicável
  style?: string; // estilo da tatuagem, se aplicável
  description?: string;
  preferredShifts: PreferredShift[];
  preferredWeekDays?: WeekDay[];
  price?: number;
  responsible: {
    id: string;
    name: string;
  };
  client: {
    id: string;
    name: string;
  };
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateBudget {
  id: string;
  status: BudgetStatus;
  bodyPlacement: BodyPlacement;
  referenceImages: string[];
  width: number; // largura da tatuagem em cm, se aplicável
  height: number; // altura da tatuagem em cm, se aplicável
  style?: string; // estilo da tatuagem, se aplicável
  description?: string;
  preferredShifts: PreferredShift[];
  preferredWeekDays?: WeekDay[];
  price?: number;
  responsibleId: string;
  client: CreateClient;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface UpdateBudget extends Partial<CreateBudget> {
  id: string;
}

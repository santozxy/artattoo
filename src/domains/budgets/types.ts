import { Service } from "@/utils/services";
import { CreateClient } from "../clients/types";

export type BudgetStatus =
  | "pending" // Cliente enviou pedido, aguardando cotação do artista
  | "quoted" // Artista definiu preço, aguardando resposta do cliente
  | "scheduled" // Cliente aceitou e agendamento foi criado
  | "completed" // Serviço finalizado
  | "canceled"; // Cancelado pelo artista ou cliente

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

export type BodyPlacementTattoo =
  | "arm"
  | "upperArm"
  | "forearm"
  | "innerArm"
  | "outerArm"
  | "elbow"
  | "wrist"
  | "ear"
  | "leg"
  | "thigh"
  | "calf"
  | "knee"
  | "ankle"
  | "back"
  | "upperBack"
  | "lowerBack"
  | "chest"
  | "sternum"
  | "stomach"
  | "abdomen"
  | "neck"
  | "neckFront"
  | "neckBack"
  | "face"
  | "forehead"
  | "cheek"
  | "jaw"
  | "head"
  | "hand"
  | "fingers"
  | "palm"
  | "foot"
  | "toes"
  | "rib"
  | "shoulder"
  | "waist"
  | "hip"
  | "genital"
  | "other";

export type BodyPlacementPiercing =
  | "ear"
  | "earLobe"
  | "earHelix"
  | "nose"
  | "noseSeptum"
  | "lip"
  | "eyebrow"
  | "tongue"
  | "navel"
  | "nipple"
  | "genital"
  | "other";

export type BodyPlacement = BodyPlacementTattoo | BodyPlacementPiercing;

export interface BudgetClient {
  id: string;
  name: string;
  email?: string | null;
  phone: string;
}

export interface Budget {
  id: string;
  status: BudgetStatus;
  service: Service;
  bodyPlacement: BodyPlacement;
  referenceImages: string[];
  size: number | null; // tamanho da tatuagem em cm, se aplicável
  description: string | null;
  preferredShifts: PreferredShift[];
  preferredWeekDays?: WeekDay[];
  price: number | null; // Preço definido na aprovação do orçamento
  client: BudgetClient;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateBudgetForm {
  status: BudgetStatus;
  service: Service | null;
  bodyPlacement: BodyPlacement | null;
  referenceImages: File[];
  size: number | null; // tamanho da tatuagem em cm, se aplicável
  description: string | null;
  preferredShifts: PreferredShift[];
  preferredWeekDays: WeekDay[];
  price: number | null;
  client: CreateClient;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateBudgetFirestore extends Omit<
  Budget,
  "id" | "createdAt" | "updatedAt" | "bodyPlacement" | "service"
> {
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
  bodyPlacement: string | null;
  service: Service | null;
}

export type UpdateBudget = Partial<CreateBudgetForm>;

export interface PublicBudgetReceipt {
  budgetId: string;
  createdAt: string;
  studioName: string;
  clientName: string;
  service: Service | null;
}

export interface BudgetPriceSuggestionInput {
  service: Service;
  bodyPlacement: BodyPlacement | null;
  size: number | null;
  description: string | null;
  preferredShifts: PreferredShift[];
  preferredWeekDays?: WeekDay[];
  currentPrice: number | null;
  referenceImages: string[];
  referenceImagesCount: number;
  marketContext?: {
    city?: string | null;
    state?: string | null;
    neighborhood?: string | null;
    zipCode?: string | null;
    country?: string | null;
    currency?: string | null;
  };
}

export interface BudgetPriceSuggestion {
  suggestedPrice: number | null;
  reason: string;
}

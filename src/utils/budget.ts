import {
  BodyPlacementPiercing,
  BodyPlacementTattoo,
  BudgetStatus,
  PreferredShift,
  WeekDay,
} from "@/domains/budgets/types";
import { Service } from "@/utils/services";

export const budgetStatusLabel: Record<BudgetStatus, string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado",
  canceled: "Cancelado",
};



export const budgetStatusVariant: Record<
  BudgetStatus,
  "warning" | "success" | "destructive" | "secondary"
> = {
  pending: "warning",
  approved: "success",
  rejected: "destructive",
  canceled: "secondary",
};

export const weekDayLabel: Record<WeekDay, string> = {
  monday: "Segunda",
  tuesday: "Terça",
  wednesday: "Quarta",
  thursday: "Quinta",
  friday: "Sexta",
  saturday: "Sábado",
  sunday: "Domingo",
};

export const preferredShiftLabel: Record<PreferredShift, string> = {
  morning: "Manhã",
  afternoon: "Tarde",
  evening: "Noite",
  night: "Madrugada",
  flexible: "Flexível",
};

export function formatPreferredWeekDays(days?: WeekDay[] | null) {
  if (!days?.length) return "Flexível";

  return days.map((day) => weekDayLabel[day] || day).join(", ");
}

export function formatPreferredShifts(shifts?: PreferredShift[] | null) {
  if (!shifts?.length) return "Flexível";

  return shifts.map((shift) => preferredShiftLabel[shift] || shift).join(", ");
}

export const tattooPlacements: {
  id: BodyPlacementTattoo;
  name: string;
}[] = [
  { id: "head", name: "Cabeça" },
  { id: "face", name: "Rosto" },
  { id: "forehead", name: "Testa" },
  { id: "cheek", name: "Bochecha" },
  { id: "jaw", name: "Mandíbula" },

  { id: "neck", name: "Pescoço" },
  { id: "neckFront", name: "Pescoço (Frente)" },
  { id: "neckBack", name: "Pescoço (Atrás)" },

  { id: "shoulder", name: "Ombro" },

  { id: "arm", name: "Braço" },
  { id: "upperArm", name: "Braço superior" },
  { id: "forearm", name: "Antebraço" },
  { id: "innerArm", name: "Parte interna do braço" },
  { id: "outerArm", name: "Parte externa do braço" },
  { id: "elbow", name: "Cotovelo" },
  { id: "wrist", name: "Pulso" },

  { id: "hand", name: "Mão" },
  { id: "fingers", name: "Dedos" },
  { id: "palm", name: "Palma da mão" },

  { id: "chest", name: "Peito" },
  { id: "sternum", name: "Esterno" },

  { id: "stomach", name: "Barriga" },
  { id: "abdomen", name: "Abdômen" },

  { id: "back", name: "Costas" },
  { id: "upperBack", name: "Costas superiores" },
  { id: "lowerBack", name: "Costas inferiores" },

  { id: "rib", name: "Costela" },
  { id: "waist", name: "Cintura" },
  { id: "hip", name: "Quadril" },

  { id: "leg", name: "Perna" },
  { id: "thigh", name: "Coxa" },
  { id: "knee", name: "Joelho" },
  { id: "calf", name: "Panturrilha" },
  { id: "ankle", name: "Tornozelo" },

  { id: "foot", name: "Pé" },
  { id: "toes", name: "Dedos do pé" },

  { id: "genital", name: "Genital" },
];

export const piercingPlacements: {
  id: BodyPlacementPiercing;
  name: string;
}[] = [
  // Orelha
  { id: "ear", name: "Orelha" },
  { id: "earLobe", name: "Lóbulo da orelha" },
  { id: "earHelix", name: "Hélix" },

  // Nariz
  { id: "nose", name: "Nariz" },
  { id: "noseSeptum", name: "Septo" },

  // Boca
  { id: "lip", name: "Lábio" },

  // Face
  { id: "eyebrow", name: "Sobrancelha" },

  // Interno
  { id: "tongue", name: "Língua" },

  // Corpo
  { id: "navel", name: "Umbigo" },
  { id: "nipple", name: "Mamilo" },

  // Íntimo
  { id: "genital", name: "Genital" },
];

export const bodyPlacements = {
  [Service.tattoo]: tattooPlacements,
  [Service.micropigmentation]: tattooPlacements,
  [Service.removal]: tattooPlacements,
  [Service.piercing]: piercingPlacements,
};

const bodyPlacementOptions = [...tattooPlacements, ...piercingPlacements];

export function getBodyPlacementLabel(value?: string | null) {
  if (!value) return "-";

  return bodyPlacementOptions.find((placement) => placement.id === value)?.name;
}

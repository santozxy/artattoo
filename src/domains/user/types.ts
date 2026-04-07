import { Service } from "@/utils/services";
import { ArtistStyle } from "@/utils/styles";
import { Role } from "./enums";

export interface Studio {
  id: string; // ID do estúdio, igual ao ID do usuário
  name: string;
  email: string;
  phone: string;
  cnpj: string | null;
  slug: string; // URL personalizada para o estúdio
  instagram: string | null;
  facebook: string | null;
  address: Address;
  slogan?: string | null;
  styles?: ArtistStyle[];
}

export interface User {
  id: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  cpf: string;
  bio: string | null;
  birthday: string | null;
  imageUrl: string | null;
  role: Role;
  studio: Studio;
  subscription: Subscription;
  link: string; // Link público para orçamentos
  instance: string;
  whatsapp: WhatsappSettings;
  createdAt: Date;
  updatedAt: Date | null;
  active: boolean;
  services: Service[]; // Serviços oferecidos pelo estúdio
  socialLinks: SocialLinks;
}

export interface CreateUser extends Omit<
  User,
  "id" | "createdAt" | "password"
> {
  password: string;
  confirmPassword?: string;
}

export type UpdateUser = Partial<CreateUser>;

export interface UpdateProfile {
  name: string;
  email: string;
  phone: string;
  imageUrl: string | File | null;
  bio: string | null;
  birthday: string | null;
  services: Service[];
  socialLinks: SocialLinks;
}

export interface UpdateStudioData {
  name: string;
  email: string;
  phone: string;
  cnpj: string | null;
  slogan: string | null;
  styles: ArtistStyle[];
  address: Address;
}

export interface ChangePassword {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface Address {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  complement?: string | null;
}

export interface Subscription {
  id?: string;
  isTrial: boolean;
  isPro: boolean;
  isSubscribed: boolean;
  status: "active" | "canceled" | "unpaid";
  nextCharge: number;
  start: Date;
  price: number;
  cycle: string;
  plan: string;
  limits: {
    appointments: number;
    budgets: number;
    clients: number;
    expenses: boolean;
    ai: boolean;
    whatsapp: boolean;
  };
  updatedAt: Date | null;
}

export interface WhatsappSettings {
  newAppointment: boolean;
  newBudget?: boolean; // legado
  newBudgetCreated: boolean;
  budgetPriceDefined: boolean;
  cancelBudget: boolean;
  updateAppointment: boolean;
  cancelAppointment: boolean;
  appointmentReview: boolean;
}

export interface CatalogUserOption {
  id: string;
  name: string;
  imageUrl: string | null;
  bio: string | null;
  services: Service[];
}

export interface UserBySlugStudio {
  id: string;
  name: string;
  email: string;
  phone: string;
  imageUrl: string | null;
  bio: string | null;
  services: Service[];
  socialLinks: SocialLinks;
  studio: Studio;
  subscription: {
    isSubscribed: boolean;
    isTrial: boolean;
  };
}

export interface SocialLinks {
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  youtube: string | null;
  twitter: string | null;
}

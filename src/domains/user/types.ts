import { Service } from "@/utils/services";

export type Role = "admin" | "professional" | "client";

export interface Company {
  id: string; // ID da empresa, igual ao ID do usuário
  name: string;
  email: string;
  phone: string;
  cnpj: string | null;
  slug: string; // URL personalizada para a empresa
  instagram: string | null;
  facebook: string | null;
  address: Address;
  about?: string | null;
}

export interface CatalogSettings {
  workImages: string[];
  primaryColor: string | null;
}

export interface User {
  id: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  cpf: string;
  bio: string | null;
  birthday: string | null;
  imageUrl: string | null;
  role: Role;
  company: Company;
  subscription: Subscription;
  link: string; // Link público para orçamentos
  instance?: string;
  createdAt: Date;
  updatedAt: Date | null;
  active: boolean;
  services: Service[]; // Serviços oferecidos pela empresa
  catalog: CatalogSettings;
}

export interface CreateUser extends Omit<User, "id" | "createdAt"> {
  confirmPassword?: string;
}

export type UpdateUser = Partial<CreateUser>;

export interface UpdateProfile {
  name: string;
  email: string;
  phone: string;
  imageUrl: string | null;
  bio: string | null;
  birthday: string | null;
  services: Service[];
}

export interface UpdateCompanyData {
  name: string;
  email: string;
  phone: string;
  cnpj: string | null;
  about: string | null;
  address: Address;
}

export interface UpdateCatalogSettingsData {
  catalog: {
    workImages: string[];
    primaryColor: string | null;
  };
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
    professionals: number;
    clients: number;
    catalogs: boolean;
  };
}

export interface UserBySlugCompany {
  id: string;
  name: string;
  email: string;
  phone: string;
  imageUrl: string | null;
  bio: string | null;
  services: Service[];
  catalog?: CatalogSettings;
  company: Company;
  subscription: {
    isSubscribed: boolean;
    isTrial: boolean;
  };
}

export enum Role {
  Admin = "admin",
  Employee = "employee",
}

export interface User {
  id: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  cpf: string;
  birthday: string | null;
  imageUrl: string | null;
  role: Role;
  company: {
    id: string; // ID da empresa, igual ao ID do usuário
    name: string;
    phone: string;
    cnpj: string | null;
    instagram: string | null;
    facebook: string | null;
    address: Address;
  };
  subscription: Subscription;
  link: string; // Link público para orçamentos
  instance?: string;
  createdAt: Date;
  updatedAt: Date | null;
  active: boolean;
}

export interface CreateUser extends Omit<User, "id" | "createdAt"> {
  confirmPassword?: string;
}

export type UpdateUser = Partial<CreateUser>;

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
}

export interface User {
  id: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  cpf: string;
  imageUrl: string | null;
  role: "admin" | "professional" | "client";
  company: {
    name: string;
    phone: string;
    cnpj: string | null;
    instagram: string | null;
    facebook: string | null;
    address: Address;
  };

  active: boolean;

  subscription: Subscription;
  link: string; // Link público para orçamentos
  instance?: string;

  createdAt: Date;
  updatedAt: Date | null;
}

export type CreateUser = Omit<User, "id" | "createdAt">;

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

export interface User extends Address {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  cpf: string;
  cnpj: string | null;

  active: boolean;
  subscription: Subscription;
  customerId?: string;
  imageUrl?: string | null;
  link?: string;
  instance?: string;

  createdAt: Date;
  updatedAt: Date;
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

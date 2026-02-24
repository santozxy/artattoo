export interface Client {
  id: string;
  name: string;
  cpf: string;
  cnpj: string | null;
  rg: string;
  email: string;
  phone: string;

  appointments: {
    id: string;
    name: string;
    price: number;
  }[];

  createdAt: Date;
  updatedAt: Date;
}

export interface CreateClient {
  name: string;
  cpf: string;
  cnpj?: string;
  rg: string;
  email: string;
  phone: string;
}

export interface UpdateClient {
  id: string;
  name?: string;
  cpf?: string;
  cnpj?: string;
  rg?: string;
  email?: string;
  phone?: string;
}

export interface Client {
  id: string;
  name: string;
  email?: string;
  phone: string;
  birthday?: string;
  appointments: ClientAppointment[];
  createdAt: Date;
  updatedAt: Date | null;
}

export interface ClientAppointment {
  id: string;
  name: string;
  date: Date;
  price: number;
}

export interface CreateClient {
  name: string;
  email?: string;
  phone: string;
  birthday?: string;
}

export type UpdateClient = Partial<CreateClient>

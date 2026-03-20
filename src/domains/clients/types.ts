export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthday: string;
  appointments: ClientAppointment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientAppointment {
  id: string;
  name: string;
  date: Date;
  price: number;
}

export interface CreateClient {
  name: string;
  email: string;
  phone: string;
  birthday: string;
}

export interface UpdateClient extends Partial<CreateClient> {
  id: string;
}

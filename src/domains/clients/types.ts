export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthday: string;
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
  email: string;
  phone: string;
  birthday: string;
}

export interface UpdateClient extends Partial<CreateClient> {
  id: string;
}

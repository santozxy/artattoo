import { Service } from "@/utils/services";
import { User } from "next-auth";
import type { ProfessionalCatalog } from "../catalog/types";

export type Professional = User;

export interface CreateProfessional extends Omit<
  Professional,
  "id" | "createdAt"
> {
  password: string;
  confirmPassword: string;
}

export type UpdateProfessional = Partial<CreateProfessional> & {
  id: string;
};

export interface ProfessionalOption {
  id: string;
  name: string;
  imageUrl: string | null;
  bio: string | null;
  services: Service[]; // Lista de serviços oferecidos pelo profissional
  catalog: ProfessionalCatalog;
}

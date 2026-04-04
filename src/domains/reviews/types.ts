import { Service } from "@/utils/services";

export interface Review {
  id: string;
  appointmentId: string;
  client: {
    id: string;
    name: string;
    phone: string;
  };
  service: Service;
  rating: number;
  comment: string | null;
  published: boolean;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreatePublicReview {
  appointmentId: string;
  rating: number;
  comment: string | null;
}

export interface CreateReviewFirestore extends Omit<
  Review,
  "id" | "createdAt" | "updatedAt"
> {
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}

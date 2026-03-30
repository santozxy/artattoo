export interface Promotion {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  promotionalPrice: number;
  originalPrice: number | null;
  startsAt: Date;
  endsAt: Date;
  active: boolean;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreatePromotion {
  title: string;
  description: string | null;
  imageUrl: string | File | null;
  promotionalPrice: number;
  originalPrice: number | null;
  startsAt: Date;
  endsAt: Date;
  active: boolean;
}

export type UpdatePromotion = Partial<CreatePromotion>;

export interface CreatePromotionFirestore
  extends Omit<
    Promotion,
    "id" | "createdAt" | "updatedAt" | "startsAt" | "endsAt"
  > {
  startsAt: FirebaseFirestore.Timestamp;
  endsAt: FirebaseFirestore.Timestamp;
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}

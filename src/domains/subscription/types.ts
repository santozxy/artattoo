import Stripe from "stripe";

export interface UpdateSubscriptionProps {
  userId: string;
  subscription: Stripe.Subscription;
  product: Stripe.Product;
  price: number;
}

export type CustomSubscriptionItem = Stripe.SubscriptionItem & {
  current_period_start?: number;
  current_period_end?: number;
};

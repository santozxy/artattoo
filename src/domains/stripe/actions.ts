"use server";

import { stripe } from "@/lib/stripe/stripe";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getUser } from "@/domains/user/server";
import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";

export interface StripeInvoice {
  id: string;
  number: string | null;
  status: string | null;
  amount: number;
  currency: string;
  created: number;
  pdfUrl: string | null;
  hostedInvoiceUrl: string | null;
}

export async function getCustomerInvoices(): Promise<StripeInvoice[]> {
  const user = await getUser();
  if (!user?.customerId) return [];

  try {
    const invoices = await stripe.invoices.list({
      customer: user.customerId,
      limit: 50,
    });

    return invoices.data.map((invoice) => ({
      id: invoice.id,
      number: invoice.number,
      status: invoice.status,
      amount: invoice.amount_paid || invoice.amount_due || 0,
      currency: invoice.currency,
      created: invoice.created,
      pdfUrl: invoice.invoice_pdf,
      hostedInvoiceUrl: invoice.hosted_invoice_url,
    }));
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return [];
  }
}

export async function cancelSubscription(id?: string) {
  if (!id) return;
  await stripe.subscriptions.cancel(id, {});
  revalidatePath("(private)/", "layout");
  redirect("/cancel");
}

export async function createCheckoutSession(origin: string, priceId: string) {
  try {
    const user = await getUser();
    if (!user) throw new Error("Usuário não autenticado");

    const userRef = db.collection(Collections.users).doc(user.id);
    const userDoc = await userRef.get();

    let customerId = userDoc.exists ? userDoc.data()?.customerId : null;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email || "Sem email",
        name: user.name || "Sem nome",
        metadata: { userId: user.id },
      });
      customerId = customer.id;
      await userRef.update({ customerId });
    }

    if (!priceId) throw new Error("ID do plano não fornecido");

    // Se não houver assinatura, cria uma nova normalmente
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      return_url: `${origin}/success?sessionId={CHECKOUT_SESSION_ID}`,
      client_reference_id: user.id,
      ui_mode: "embedded",
      consent_collection: {
        terms_of_service: "required",
      },
      custom_text: {
        terms_of_service_acceptance: {
          message:
            "Eu declaro que estou de acordo com [termos de serviço](https://artattoo.pro/terms) e [política de privacidade](https://artattoo.pro/policy-and-privacy).",
        },
      },
    });

    return { id: session.id, secret: session.client_secret };
  } catch (error) {
    console.error("Erro ao criar sessão de checkout:", error);
  }
}

export async function updatePlan(priceId: string) {
  try {
    const user = await getUser();
    if (!user) throw new Error("Usuário não autenticado");

    const userRef = db.collection(Collections.users).doc(user.id);
    const userDoc = await userRef.get();

    const customerId = userDoc.exists ? userDoc.data()?.customerId : null;

    if (!priceId) throw new Error("ID do plano não fornecido");

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "active",
    });

    if (subscriptions.data.length > 0) {
      const subscriptionId = subscriptions.data[0].id;
      const currentSubscription = subscriptions.data[0];

      await stripe.subscriptions.update(subscriptionId, {
        items: [
          {
            id: currentSubscription.items.data[0].id,
            price: priceId,
          },
        ],

        proration_behavior: "always_invoice",
      });
    }
  } catch (error) {
    console.error("Erro ao criar sessão de checkout:", error);
    throw new Error("Erro ao processar pagamento");
  }
}

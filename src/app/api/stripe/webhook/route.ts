import { updateSubscription } from "@/domains/subscription/requests";
import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { stripe } from "@/lib/stripe/stripe";

import { NextResponse } from "next/server";
import type Stripe from "stripe";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");
    const secret = process.env.STRIPE_WEBHOOK_SECRET!;

    if (!signature || !secret) {
      return new Response("Está faltando o segredo ou a assinatura", {
        status: 400,
      });
    }
    const event = stripe.webhooks.constructEvent(body, signature, secret);

    switch (event.type) {
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const customerId = subscription.customer as string;

        const customer = (await stripe.customers.retrieve(
          customerId,
        )) as Stripe.Customer;
        if (customer && customer.metadata.userId) {
          console.log("ENTROU", customer.metadata.userId);

          const userId = customer.metadata.userId;
          await db.collection(Collections.users).doc(userId).update({
            "subscription.isTrial": false,
            "subscription.isSubscribed": false,
            "subscription.status": "canceled",
          });
        }
        break;
      }

      case "invoice.payment_succeeded": {
        const session = event.data.object;
        const customerId = session.customer as string;
        if (customerId) {
          const customer = (await stripe.customers.retrieve(
            customerId,
          )) as Stripe.Customer;
          if (customer && customer.metadata.userId) {
            const userId = customer.metadata.userId;
            await db.collection(Collections.users).doc(userId).update({
              "subscription.isTrial": false,
              "subscription.isSubscribed": true,
              "subscription.status": "active",
            });
          }
        }
        break;
      }
      case "invoice.payment_failed": {
        const session = event.data.object as Stripe.Invoice;
        const customerId = session.customer as string;
        if (customerId) {
          const customer = (await stripe.customers.retrieve(
            customerId,
          )) as Stripe.Customer;
          if (customer && customer.metadata.userId) {
            const userId = customer.metadata.userId;
            await db.collection(Collections.users).doc(userId).update({
              "subscription.isSubscribed": false,
              "subscription.status": "canceled",
            });
          }
        }
        break;
      }

      case "checkout.session.completed": {
        const session = event.data.object;
        const customerId = session.customer as string;

        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string,
        );
        const product = await stripe.products.retrieve(
          subscription.items.data[0].price.product as string,
        );
        const price = subscription.items.data[0].price.unit_amount
          ? subscription.items.data[0].price.unit_amount / 100
          : 0;

        const customer = (await stripe.customers.retrieve(
          customerId,
        )) as Stripe.Customer;

        const userId = customer.metadata.userId;

        await updateSubscription({
          userId,
          subscription,
          product,
          price,
        });

        break;
      }
      case "customer.subscription.updated":
        const subscription = event.data.object;
        const customerId = subscription.customer as string;
        const product = await stripe.products.retrieve(
          subscription.items.data[0].price.product as string,
        );

        const customer = (await stripe.customers.retrieve(
          customerId,
        )) as Stripe.Customer;

        const userId = customer.metadata.userId;

        const price = subscription.items.data[0].price.unit_amount
          ? subscription.items.data[0].price.unit_amount / 100
          : 0;
        await updateSubscription({
          userId,
          subscription,
          product,
          price,
        });

        break;
    }
    return NextResponse.json({
      status: 200,
      message: "Webhook processado com sucesso",
    });
  } catch (error) {
    console.log("Erro ao processar o webhook", error);
    return NextResponse.json({
      status: 500,
      message: "Erro ao processar o webhook",
    });
  }
}

import Stripe from "stripe";
import { headers } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const body = await req.text();
  const sig = (await headers()).get("stripe-signature")!;

  try {
    const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    console.log("Webhook event:", event.type);
    // handle checkout.session.completed, payment_intent.succeeded, etc.
    return Response.json({ received: true });
  } catch (err) {
    return Response.json({ error: "Webhook error" }, { status: 400 });
  }
}

# جلسه ۸۲ — Payment Integration

## اهداف یادگیری
- Stripe را با Next.js استفاده کنید.
- Checkout Session بسازید.
- webhook را برای payment confirmation تنظیم کنید.

## پیش‌نیازها
- جلسه ۸۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install stripe @stripe/stripe-js
```

### Server Action برای checkout
```ts
"use server";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createCheckoutSession() {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{ price: "price_xxx", quantity: 1 }],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/cancel`,
  });
  return session.url;
}
```

### Webhook
```ts
// app/api/webhooks/stripe/route.ts
import { headers } from "next/headers";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = (await headers()).get("stripe-signature")!;
  const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  // handle event
  return Response.json({ received: true });
}
```

## کد جلسه
`src/` — Stripe checkout.

## جمع‌بندی
Stripe = استاندارد پرداخت. جلسهٔ بعد CMS + WebSocket.

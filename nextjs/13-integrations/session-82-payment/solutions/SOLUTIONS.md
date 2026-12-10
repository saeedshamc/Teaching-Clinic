# پاسخ تمرین‌ها — جلسه ۸۲

## آسان
۱. صفحه پرداخت Stripe را می‌سازد — بدون PCI compliance.
۲. payment events را از Stripe دریافت می‌کند — confirmation.

## متوسط
۳. `mode: "subscription"` + recurring price.
۴. `stripe.billingPortal.sessions.create`.

## سخت
۵. `checkout.session.completed` webhook → `prisma.order.create`.
۶. `stripe.refunds.create({payment_intent})`.

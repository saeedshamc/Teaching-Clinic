# جلسه ۸۱ — Email Integration

## اهداف یادگیری
- Nodemailer یا Resend را با Next.js استفاده کنید.
- Server Action برای ارسال email بنویسید.
- template را با React Email بسازید.

## پیش‌نیازها
- جلسه ۸۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Resend (modern)
```bash
npm install resend
```
```ts
"use server";
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(to: string, subject: string) {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to,
    subject,
    html: `<p>Hello!</p>`,
  });
}
```

### Nodemailer (traditional)
```bash
npm install nodemailer
```
```ts
import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({ host: "smtp.gmail.com", ... });
await transporter.sendMail({ from, to, subject, html });
```

### نکات
- API key را در env var نگه دارید
- rate limiting را در نظر بگیرید
- template را با JSX بسازید (React Email)

## کد جلسه
`src/` — email با Resend.

## جمع‌بندی
Email = transactional notifications. جلسهٔ بعد Payment.

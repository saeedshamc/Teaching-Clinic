# جلسه ۸۴ — Vercel Deployment

## اهداف یادگیری
- پروژه را روی Vercel deploy کنید.
- environment variables را تنظیم کنید.
- preview deployments را بشناسید.

## پیش‌نیازها
- جلسه ۸۳

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Deploy روی Vercel
```bash
npm i -g vercel
vercel
```
یا GitHub integration — push به main → auto deploy.

### env vars
در Vercel Dashboard → Settings → Environment Variables:
- `DATABASE_URL`
- `AUTH_SECRET`
- `STRIPE_SECRET_KEY`

### Preview deployments
هر PR یک preview URL می‌گیرد — `https://project-git-branch.vercel.app`.

### نکات
- `next.config.ts` برای custom config
- Edge Runtime برای serverless functions
- ISR روی Vercel خودکار کار می‌کند

## کد جلسه
`src/` — next.config + deploy guide.

## جمع‌بندی
Vercel = zero-config deploy برای Next.js. جلسهٔ بعد Docker.

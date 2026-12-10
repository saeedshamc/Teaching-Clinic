# جلسه ۸۸ — Env Variables و Monitoring

## اهداف یادگیری
- env vars را در Next.js مدیریت کنید.
- secrets را secure نگه دارید.
- monitoring و logging را پیاده کنید.

## پیش‌نیازها
- جلسه ۸۷

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### env vars
```bash
# .env.local (local)
DATABASE_URL="..."

# .env.production (production)
DATABASE_URL="..."
```

### NEXT_PUBLIC_ prefix
```ts
// client component
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```
فقط `NEXT_PUBLIC_` vars در client bundle می‌آیند — بقیه server-only.

### .env.example
```bash
DATABASE_URL="your-url"
AUTH_SECRET="your-secret"
```

### Monitoring
- Vercel Analytics
- Sentry برای error tracking
- `console.log` → structured logging

```ts
// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }
}
```

## کد جلسه
`src/` — env vars + logging.

## جمع‌بندی
Env vars = config management. جلسهٔ بعد Capstone Deployment.

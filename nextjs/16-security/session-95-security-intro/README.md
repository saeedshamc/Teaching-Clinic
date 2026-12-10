# جلسه ۹۵ — امنیت Next.js مقدمه

## اهداف یادگیری
- تهدیدات رایج Next.js را بشناسید.
- XSS، CSRF و injection را در Next.js بررسی کنید.
- security headers را تنظیم کنید.

## پیش‌نیازها
- جلسه ۹۴

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### تهدیدات رایج
| تهدید | توضیح | دفاع |
|---|---|---|
| XSS | inject script | sanitize, CSP |
| CSRF | forged request | SameSite cookies, origin check |
| Injection | SQL/code injection | parameterized queries, validation |
| Secrets exposure | env vars در client | `NEXT_PUBLIC_` فقط برای public |

### Security Headers
```ts
// next.config.ts
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=()" },
];
```

### CSP
```ts
{ key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline'" }
```

## کد جلسه
`src/` — security headers + validation.

## جمع‌بندی
امنیت = defense in depth. جلسهٔ بعد Server Actions security.

# جلسه ۵۹ — OAuth Providers

## اهداف یادگیری
- GitHub/Google OAuth را با Auth.js تنظیم کنید.
- env vars را برای OAuth تنظیم کنید.
- signIn با provider را پیاده کنید.

## پیش‌نیازها
- جلسه ۵۸

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### GitHub OAuth
```ts
import GitHub from "next-auth/providers/github";

providers: [
  GitHub({
    clientId: process.env.GITHUB_ID,
    clientSecret: process.env.GITHUB_SECRET,
  }),
]
```

### .env
```
GITHUB_ID="..."
GITHUB_SECRET="..."
```

### Login page با provider
```tsx
import { signIn } from "@/auth";
<button onClick={() => signIn("github")}>Login with GitHub</button>
```

### Callback URL
در GitHub OAuth App: `http://localhost:3000/api/auth/callback/github`

### نکات
- OAuth tokens را در DB ذخیره نکنید مگر لازم باشد
- `allowDangerousEmailAccountLinking` برای لینک account ها

## کد جلسه
`src/` — GitHub OAuth.

## جمع‌بندی
OAuth = login بدون password. جلسهٔ بعد محافظت با Middleware.

# جلسه ۵۷ — Auth.js مقدمه

## اهداف یادگیری
- Auth.js (NextAuth) را نصب و راه‌اندازی کنید.
- Credentials provider را پیاده کنید.
- Session را در Server Component بخوانید.

## پیش‌نیازها
- جلسه ۵۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install next-auth@beta @auth/prisma-adapter
```

### auth.ts
```ts
// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        // user را از DB پیدا کنید
        if (user) return user;
        return null;
      },
    }),
  ],
});
```

### Route Handler
```ts
// app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

### Session در Server Component
```tsx
import { auth } from "@/auth";
const session = await auth();
```

## کد جلسه
`src/` — Auth.js با credentials.

## جمع‌بندی
Auth.js = authentication استاندارد Next.js. جلسهٔ بعد JWT و Session.

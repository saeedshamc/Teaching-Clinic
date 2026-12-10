# جلسه ۶۰ — محافظت با Middleware

## اهداف یادگیری
- middleware.ts برای auth guard بنویسید.
- protected routes را تنظیم کنید.
- matcher را بهینه کنید.

## پیش‌نیازها
- جلسه ۵۹

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### middleware.ts
```ts
// middleware.ts
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isProtected = req.nextUrl.pathname.startsWith("/dashboard");

  if (isProtected && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (!isProtected && isLoggedIn && req.nextUrl.pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
```

### نکات
- middleware در edge runtime اجرا می‌شود — DB access محدود
- matcher را محدود کنید تا performance بهتر شود
- برای JWT decode از `auth()` استفاده کنید

## کد جلسه
`src/` — middleware + protected route.

## جمع‌بندی
Middleware = لایهٔ اول محافظت. جلسهٔ بعد RBAC.

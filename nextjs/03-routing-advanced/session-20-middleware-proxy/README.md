# جلسه ۲۰ — Middleware / Proxy

## اهداف یادگیری
- `middleware.ts` را بنویسید — قبل از هر request اجرا می‌شود.
- auth check، redirect و header injection را انجام دهید.
- matcher برای محدود کردن اجرا را تنظیم کنید.
- تفاوت با Server Actions و Route Handlers را بفهمید.

## پیش‌نیازها
- جلسه ۱۹

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Middleware چیست؟
فایل `middleware.ts` در root (یا `src/`) — قبل از هر request به routeها اجرا می‌شود. برای:
- Auth redirects (بفرست به /login)
- Locale detection
- Security headers
- A/B testing
- Rewrite URLs

### ساختار
```ts
// middleware.ts (root یا src/)
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // logic
  return NextResponse.next(); // یا redirect/rewrite
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"], // فقط این مسیرها
};
```

### مثال Auth
```ts
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token");
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
```

### نکات مهم
- middleware روی **Edge Runtime** اجرا می‌شود — Node APIs در دسترس نیستند (محدود)
- در Next 16 نام آن به `proxy.ts` تغییر کرده (runtime به Node.js edge)
- نمی‌تواند state management یا heavy computation انجام دهد
- برای auth واقعی از Auth.js middleware استفاده می‌شود (فاز ۶)

### matcher
```ts
matcher: [
  "/dashboard/:path*",     // همهٔ dashboard
  "/((?!api|_next/static|_next/image|favicon.ico).*)", // همه به‌جز...
]
```

## کد جلسه
`src/` — middleware با auth check و locale.

## جمع‌بندی
Middleware لایهٔ اول دفاع و routing است. جلسهٔ بعد Redirect و Rewrite.

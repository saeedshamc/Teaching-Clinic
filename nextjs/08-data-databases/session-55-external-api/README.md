# جلسه ۵۵ — اتصال به API بیرونی (Django REST)

## اهداف یادگیری
- از Next.js به REST API خارجی متصل شوید.
- Server Component و Route Handler برای proxy استفاده کنید.
- auth token و error handling را مدیریت کنید.

## پیش‌نیازها
- جلسه ۵۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### فرض
Django REST API در `http://localhost:8000/api/` اجرا می‌شود.

### در Server Component
```ts
async function getPosts() {
  const res = await fetch("http://localhost:8000/api/posts/", {
    headers: { Authorization: `Token ${process.env.DJANGO_TOKEN}` },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}
```

### Route Handler به‌عنوان proxy
```ts
// app/api/posts/route.ts
export async function GET() {
  const res = await fetch("http://localhost:8000/api/posts/", {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });
  const data = await res.json();
  return Response.json(data);
}
```

### چرا proxy؟
- مخفی کردن token از client
- CORS را دور می‌زند
- cache و transform داده

## کد جلسه
`src/` — fetch از API خارجی.

## جمع‌بندی
API بیرونی را از server صدا بزنید — token امن می‌ماند. جلسهٔ بعد Capstone دیتابیس.

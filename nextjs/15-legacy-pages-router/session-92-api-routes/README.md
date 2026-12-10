# جلسه ۹۲ — API Routes در Pages Router

## اهداف یادگیری
- `pages/api/` را برای REST API بسازید.
- GET/POST/PUT/DELETE handlers بنویسید.
- تفاوت با App Router Route Handlers را بفهمید.

## پیش‌نیازها
- جلسه ۹۱

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### API Route
```tsx
// pages/api/users.ts
export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json({ users: [] });
  } else if (req.method === "POST") {
    res.status(201).json({ message: "Created" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
```

### Dynamic API Route
```tsx
// pages/api/users/[id].ts
export default function handler(req, res) {
  const { id } = req.query;
  res.status(200).json({ id, method: req.method });
}
```

### App Router equivalent
```tsx
// app/api/users/route.ts
export async function GET() { return Response.json({ users: [] }); }
export async function POST() { return Response.json({ message: "Created" }); }
```

### تفاوت
- Pages: `req`/`res` objects (Node.js style)
- App: Web `Request`/`Response` objects

## کد جلسه
`src/` — API routes examples.

## جمع‌بندی
API Routes = legacy REST API. جلسهٔ بعد _app و _document.

# جلسه ۸۳ — Headless CMS + WebSocket + Capstone Integrations

## اهداف یادگیری
- Headless CMS (مثل Sanity/Strapi) را با Next.js استفاده کنید.
- WebSocket برای real-time اضافه کنید.
- همه integrations را ترکیب کنید.

## پیش‌نیازها
- جلسه ۸۲

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### Headless CMS
محتوا در CMS خارجی — Next.js frontend.
```ts
// Sanity
import { createClient } from "next-sanity";
const client = createClient({ projectId, dataset, apiVersion });
const posts = await client.fetch(`*[_type == "post"]`);
```

### WebSocket در Next.js
Next.js API routes WebSocket را به‌صورت native پشتیبانی نمی‌کنند — از Server-Sent Events یا external service (Pusher, Ably) استفاده کنید.

```ts
// Route Handler با SSE
export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const send = () => controller.enqueue(`data: ${Date.now()}\n\n`);
      const interval = setInterval(send, 1000);
      return () => clearInterval(interval);
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream" } });
}
```

### Client
```tsx
useEffect(() => {
  const es = new EventSource("/api/events");
  es.onmessage = (e) => console.log(e.data);
  return () => es.close();
}, []);
```

## کد جلسه
`src/` — CMS fetch + SSE.

## جمع‌بندی
فاز ۷ کامل شد. فاز بعد: Deployment و DevOps.

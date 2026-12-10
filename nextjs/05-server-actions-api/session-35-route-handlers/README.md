# جلسه ۳۵ — Route Handlers مقدمه

## اهداف یادگیری
- `route.ts` بسازید — API endpoints در App Router.
- HTTP methods (GET, POST, PUT, DELETE) را پیاده کنید.
- `NextRequest` و `NextResponse` را استفاده کنید.
- تفاوت با Server Actions را درک کنید.

## پیش‌نیازها
- جلسه ۳۴

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Route Handler چیست؟
فایل `route.ts` در `app/` — endpoint که HTTP methods را handle می‌کند. جایگزین API Routes در Pages Router.

### ساختار
```
app/api/posts/route.ts    → /api/posts
app/api/posts/[id]/route.ts → /api/posts/123
```

### مثال
```ts
// app/api/posts/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const posts = await getPosts();
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const post = await createPost(body);
  return NextResponse.json(post, { status: 201 });
}
```

### Dynamic params
```ts
// app/api/posts/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = await getPost(Number(id));
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}
```

### Server Actions vs Route Handlers
| | Server Action | Route Handler |
|---|---|---|
| Caller | UI components | HTTP clients |
| Return | React state | JSON Response |
| Auth | session cookies | headers/tokens |
| Use case | forms, mutations | REST API, webhooks |

## کد جلسه
`src/` — REST API با Route Handlers.

## جمع‌بندی
Route Handlers = API endpoints مدرن. جلسهٔ بعد الگوهای پیشرفته‌تر.

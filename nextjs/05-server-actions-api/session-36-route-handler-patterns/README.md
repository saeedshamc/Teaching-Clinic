# جلسه ۳۶ — الگوهای Route Handler (REST)

## اهداف یادگیری
- الگوهای REST را در Route Handlers پیاده کنید.
- pagination، filtering، sorting را اضافه کنید.
- error handling استاندارد بسازید.
- middleware با API routes را ترکیب کنید.

## پیش‌نیازها
- جلسه ۳۵

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### الگوی REST کامل
```
GET    /api/posts          → لیست (با pagination)
GET    /api/posts/[id]     → یک پست
POST   /api/posts          → ایجاد
PUT    /api/posts/[id]     → ویرایش کامل
PATCH  /api/posts/[id]     → ویرایش جزئی
DELETE /api/posts/[id]     → حذف
```

### Pagination
```ts
const { searchParams } = new URL(request.url);
const page = parseInt(searchParams.get("page") || "1");
const limit = parseInt(searchParams.get("limit") || "10");
const offset = (page - 1) * limit;

const posts = await db.post.findMany({
  skip: offset,
  take: limit,
});

return NextResponse.json({
  data: posts,
  pagination: { page, limit, total, pages: Math.ceil(total / limit) }
});
```

### Filtering و Sorting
```ts
const status = searchParams.get("status");
const sort = searchParams.get("sort") || "createdAt";
const order = searchParams.get("order") || "desc";

const where = status ? { status } : {};
const orderBy = { [sort]: order };
```

### Error Response استاندارد
```ts
function errorResponse(message: string, status: number, code?: string) {
  return NextResponse.json(
    { error: { message, code: code || "UNKNOWN", status } },
    { status }
  );
}
```

## کد جلسه
`src/` — REST API کامل با pagination/filtering.

## جمع‌بندی
REST API استاندارد و predictable. جلسهٔ بعد امنیت Server Actions.

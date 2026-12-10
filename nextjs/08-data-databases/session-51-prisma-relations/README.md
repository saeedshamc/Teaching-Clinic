# جلسه ۵۱ — روابط و Queryهای Prisma

## اهداف یادگیری
- رابطه‌های one-to-many و many-to-many را مدل کنید.
- `include` و `select` را استفاده کنید.
- فیلتر، مرتب‌سازی و pagination بنویسید.

## پیش‌نیازها
- جلسه ۵۰

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### روابط
```prisma
model User {
  id    Int    @id @default(autoincrement())
  name  String
  posts Post[]
}

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id])
  authorId Int
}
```

### include
```ts
const users = await prisma.user.findMany({
  include: { posts: true },
});
// [{ id:1, name:"Ali", posts:[...] }]
```

### select
```ts
const users = await prisma.user.findMany({
  select: { id: true, name: true },
});
```

### فیلتر و pagination
```ts
await prisma.post.findMany({
  where: { published: true },
  orderBy: { createdAt: "desc" },
  skip: 0,
  take: 10,
});
```

## کد جلسه
`src/` — User + Post با include.

## جمع‌بندی
Prisma روابط را type-safe مدیریت می‌کند. جلسهٔ بعد Drizzle.

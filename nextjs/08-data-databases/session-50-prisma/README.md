# جلسه ۵۰ — Prisma

## اهداف یادگیری
- Prisma را نصب و راه‌اندازی کنید.
- schema.prisma بنویسید.
- Client را در Next.js استفاده کنید.

## پیش‌نیازها
- جلسه ۴۹

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install prisma @prisma/client
npx prisma init
```
`prisma/schema.prisma` و `.env` ساخته می‌شوند.

### schema
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Task {
  id        Int      @id @default(autoincrement())
  title     String
  done      Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

### Migration
```bash
npx prisma migrate dev --name init
```

### استفاده
```ts
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export default prisma;
```

```tsx
const tasks = await prisma.task.findMany();
```

## کد جلسه
`src/` — Prisma + SQLite + Task list.

## جمع‌بندی
Prisma = type-safe ORM. جلسهٔ بعد مدل‌ها و روابط.

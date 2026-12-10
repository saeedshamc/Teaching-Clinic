# جلسه ۵۳ — Migration و Seed

## اهداف یادگیری
- migration در Prisma و Drizzle را مدیریت کنید.
- seed data بنویسید.
- schema changes را امن deploy کنید.

## پیش‌نیازها
- جلسه ۵۲

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Prisma Migration
```bash
npx prisma migrate dev --name add_user_role
```
- schema.prisma را تغییر می‌دهید
- migrate dev تغییر را اعمال و migration file می‌سازد
- در production: `npx prisma migrate deploy`

### Seed
```ts
// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { name: "Ali", email: "ali@example.com" },
      { name: "Sara", email: "sara@example.com" },
    ],
  });
}
main();
```
```json
// package.json
"prisma": { "seed": "ts-node prisma/seed.ts" }
```
```bash
npx prisma db seed
```

### Drizzle Migration
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### Best Practices
- هر تغییر schema = یک migration
- seed فقط برای dev/test — نه production
- migration file ها را در git کامیت کنید

## کد جلسه
`src/` — seed file و مثال migration.

## جمع‌بندی
Migration = تغییرات schema کنترل‌شده. جلسهٔ بعد Server Actions + DB.

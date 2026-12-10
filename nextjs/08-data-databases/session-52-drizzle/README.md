# جلسه ۵۲ — Drizzle ORM

## اهداف یادگیری
- Drizzle را به‌عنوان جایگزین Prisma بشناسید.
- schema را با TypeScript بنویسید.
- migration و query بنویسید.

## پیش‌نیازها
- جلسه ۵۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### چرا Drizzle؟
- سبک‌تر از Prisma، SQL-like
- schema در TypeScript — بدون DSL جدا
- edge runtime friendly

### نصب
```bash
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit
```

### schema
```ts
// db/schema.ts
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const tasks = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  done: integer("done").default(0),
});
```

### استفاده
```ts
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { tasks } from "./db/schema";

const sqlite = new Database("data.db");
const db = drizzle(sqlite);
const all = await db.select().from(tasks);
```

## کد جلسه
`src/` — Drizzle + SQLite.

## جمع‌بندی
Drizzle = ORM سبک با TypeScript. جلسهٔ بعد Migration.

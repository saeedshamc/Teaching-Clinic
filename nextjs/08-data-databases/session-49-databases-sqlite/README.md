# جلسه ۴۹ — دیتابیس‌ها و SQLite

## اهداف یادگیری
- تفاوت SQLite و PostgreSQL را بفهمید.
- SQLite را در Next.js با better-sqlite3 استفاده کنید.
- connection pooling و env vars را بشناسید.

## پیش‌نیازها
- جلسه ۴۸

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### SQLite vs PostgreSQL
| | SQLite | PostgreSQL |
|---|---|---|
| فایل | بله | نه (سرور) |
| همزمانی | محدود | بالا |
| production | کوچک/medium | بزرگ |

### SQLite در Next.js
```bash
npm install better-sqlite3
```
```ts
// lib/db.ts
import Database from "better-sqlite3";
const db = new Database("./data.db");
db.exec(`CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)`);
export default db;
```

### استفاده در Server Component
```tsx
import db from "@/lib/db";
export default function Page() {
  const tasks = db.prepare("SELECT * FROM tasks").all();
  return <ul>{tasks.map(t => <li key={t.id}>{t.title}</li>)}</ul>;
}
```

### نکات
- `better-sqlite3` synchronous — برای Server Components مناسب
- در Serverless (Vercel) SQLite با filesystem problem دارد — PostgreSQL بهتر است
- `db.prepare` برای جلوگیری از SQL injection

## کد جلسه
`src/` — tasks با SQLite.

## جمع‌بندی
SQLite برای پروژه‌های کوچک/medium. جلسهٔ بعد Prisma.

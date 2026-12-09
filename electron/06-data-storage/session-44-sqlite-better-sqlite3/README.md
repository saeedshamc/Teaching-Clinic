# جلسه ۴۴ — SQLite با better-sqlite3

## اهداف یادگیری
- `better-sqlite3` برای SQLite در Electron
- native module و rebuild برای Electron
- basic CRUD operations
- prepared statements
- transactions
- migrations
- IPC برای database access

## پیش‌نیازها
- جلسه ۴۳: electron-store

## مدت زمان پیشنهادی
۵۵ دقیقه

## نصب و Rebuild

```bash
npm install better-sqlite3
# rebuild برای Electron:
npm rebuild better-sqlite3 --runtime=electron --target=33.0.0
```

یا با `electron-rebuild`:

```bash
npm i -D electron-rebuild
npx electron-rebuild -f -w better-sqlite3
```

## Basics

```js
const Database = require("better-sqlite3");
const db = new Database(path.join(app.getPath("userData"), "app.db"));

// CREATE TABLE
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Prepared statements
const insert = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)");
const getAll = db.prepare("SELECT * FROM users");
const getById = db.prepare("SELECT * FROM users WHERE id = ?");

insert.run("Ali", "ali@example.com");
const users = getAll.all();
const user = getById.get(1);
```

## Transactions

```js
db.transaction(() => {
  insert.run("User1", "u1@test.com");
  insert.run("User2", "u2@test.com");
  // اگر هر کدام fail شود، همه rollback
})();
```

## کد جلسه
`src/` — contact manager با SQLite

```bash
cd src && npm install && npm run rebuild && npm start
```

## خطاهای رایج
- better-sqlite3 بدون rebuild → `NODE_MODULE_VERSION` mismatch
- synchronous API → block main process برای queryهای سنگین
- SQL injection → همیشه prepared statements

## جمع‌بندی
- better-sqlite3 = synchronous SQLite
- prepared statements برای security
- transactions برای atomicity
- جلسه بعد: IndexedDB در renderer

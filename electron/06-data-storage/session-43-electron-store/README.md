# جلسه ۴۳ — electron-store

## اهداف یادگیری
- `electron-store` برای key-value storage
- JSON file روی disk
- schema validation
- encryption (با safeStorage)
- watch برای تغییرات
- migrations

## پیش‌نیازها
- جلسه ۴۲: Multi Window

## مدت زمان پیشنهادی
۴۵ دقیقه

## Basics

```js
const Store = require("electron-store");

const store = new Store({
  name: "settings", // settings.json در userData
  defaults: {
    theme: "dark",
    fontSize: 14,
    notifications: true,
  },
});

store.set("theme", "light");
store.get("theme"); // "light"
store.has("theme");
store.delete("theme");
store.clear();
```

## Schema Validation

```js
const store = new Store({
  schema: {
    theme: { type: "string", enum: ["light", "dark", "system"] },
    fontSize: { type: "number", minimum: 8, maximum: 32 },
    notifications: { type: "boolean" },
  },
});
```

## Watch برای تغییرات

```js
store.onDidChange("theme", (newValue, oldValue) => {
  console.log(`Theme changed: ${oldValue} → ${newValue}`);
  // notify renderer
});
```

## کد جلسه
`src/` — settings app با electron-store

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- Store بدون name → از app name استفاده می‌کند
- schema mismatch → error هنگام set
- encryption نیاز به safeStorage دارد

## جمع‌بندی
- electron-store = JSON key-value
- schema برای validation
- onDidChange برای reactivity
- جلسه بعد: SQLite

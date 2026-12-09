# جلسه ۶۵ — اعتبارسنجی IPC (Input Validation)

## اهداف یادگیری
- چرا هر IPC call باید validate شود
- الگوی validation دوبل (preload + main)
- Schema validation با کتابخانه‌ها (zod، joi، yup)
- rate limiting برای IPC
- audit logging
- ضد مثال: اعتماد به renderer

## پیش‌نیازها
- جلسه ۲۴: امنیت IPC
- جلسه ۶۱: contextIsolation

## مدت زمان پیشنهادی
۵۰ دقیقه

## اصل مهم

**هرگز به renderer اعتماد نکنید.** Renderer می‌تواند compromised شود (XSS، malicious extension، bug). Main process باید همیشه ورودی را validate کند.

Validation دوبل:
1. **Preload:** validation سریع برای UX (fail fast، پیام خوب به کاربر)
2. **Main:** validation کامل برای امنیت (non-negotiable)

## الگوی validation

```js
// main.js
function validateNoteInput(input) {
  if (typeof input !== "object" || input === null) throw new Error("invalid input");
  if (typeof input.title !== "string") throw new Error("title must be string");
  if (input.title.length === 0 || input.title.length > 200) throw new Error("title length invalid");
  if (input.tags !== undefined && !Array.isArray(input.tags)) throw new Error("tags must be array");
  return { title: input.title.trim(), tags: input.tags || [] };
}

ipcMain.handle("notes:add", (_e, input) => {
  const clean = validateNoteInput(input); // throws on invalid
  return db.insert(clean);
});
```

## Schema validation با zod

```js
const { z } = require("zod");

const NoteSchema = z.object({
  title: z.string().min(1).max(200),
  tags: z.array(z.string().max(50)).max(10).optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

ipcMain.handle("notes:add", (_e, input) => {
  const parsed = NoteSchema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.message);
  return db.insert(parsed.data);
});
```

## Rate Limiting

```js
class RateLimiter {
  constructor(maxPerWindow, windowMs) {
    this.max = maxPerWindow;
    this.window = windowMs;
    this.hits = new Map(); // key -> [timestamps]
  }
  check(key) {
    const now = Date.now();
    const arr = (this.hits.get(key) || []).filter(t => now - t < this.window);
    if (arr.length >= this.max) return false;
    arr.push(now);
    this.hits.set(key, arr);
    return true;
  }
}

const ipcLimiter = new RateLimiter(100, 60000); // 100 calls per minute per channel

ipcMain.handle("expensive:op", (e, input) => {
  if (!ipcLimiter.check("expensive:op")) throw new Error("rate limit exceeded");
  // ...
});
```

## Audit Logging

```js
const auditLog = [];
function audit(channel, sender, args, result, error) {
  auditLog.push({
    ts: new Date().toISOString(),
    channel,
    sender: sender?.id,
    args: sanitizeArgs(args), // هرگز secrets لاگ نکنید
    ok: !error,
    error: error?.message,
  });
  if (auditLog.length > 10000) auditLog.shift();
}
```

## کد جلسه
`src/` — اپی با:
- validation دستی برای چند type مختلف
- zod schema برای complex input
- rate limiter
- audit log که در UI قابل مشاهده است
- مثال «بد» (بدون validation) در کامنت برای مقایسه

## نکات امنیتی
- هرگز `eval` یا `new Function` روی ورودی IPC نزنید
- Object injection: `if (input.__proto__) throw` یا از `Object.create(null)` استفاده کنید
- Path traversal: هرگز path را مستقیم از renderer نگیرید — whitelist directories
- حجم داده: `if (JSON.stringify(input).length > 1MB) throw`

## خطاهای رایج
- validation فقط در preload → renderer compromised می‌تواند bypass کند
- `typeof input === 'object'` کافی نیست → null و array هم object هستند
- regexهای ناقص → ReDoS یا bypass
- rate limiter per-IP در Electron → باید per-channel یا per-window باشد

## جمع‌بندی
- Validation دوبل: preload برای UX، main برای امنیت
- zod برای schema complexity
- Rate limiting برای محافظت از DoS
- Audit log برای forensic
- جلسه بعد: Supply Chain Security

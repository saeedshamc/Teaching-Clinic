# جلسه ۵ — Async/Await و Promises

## اهداف یادگیری
- Promise lifecycle را بفهمید.
- `async/await` بنویسید و خطاها را با try/catch مدیریت کنید.
- `Promise.all` برای parallel fetching را بشناسید.
- fetch API را در Node و مرورگر تمرین کنید.

## پیش‌نیازها
- جلسه ۴

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Promise چیست؟
شی‌ای که نتیجهٔ یک عملیات async را نشان می‌دهد: `pending → fulfilled/rejected`.

```js
const p = fetch("https://api.example.com/data");
p.then(res => res.json()).then(data => console.log(data));
```

### async/await — سینتکس مدرن
```js
async function getUser(id) {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// استفاده
const user = await getUser(1);
```

### الگوهای مهم
```js
// Parallel — Promise.all
const [users, posts] = await Promise.all([
  fetch("/api/users").then(r => r.json()),
  fetch("/api/posts").then(r => r.json()),
]);

// Sequential — await پشت سر هم
const user = await getUser(1);
const posts = await getUserPosts(user.id);

// Error handling
try {
  const data = await riskyCall();
} catch (err) {
  console.error("Failed:", err.message);
}

// finally
try { ... } catch { ... } finally { cleanup(); }
```

### در Next.js
- Server Components می‌توانند `async` باشند و `await` مستقیم بنویسند — نیازی به `.then` نیست
- Server Actions و Route Handlers هم async هستند

## کد جلسه
`src/` — تمرین‌های async قابل اجرا با Node 20+ (fetch داخلی دارد).

## جمع‌بندی
async/await پایهٔ data fetching در Next.js است. جلسهٔ بعد TypeScript.

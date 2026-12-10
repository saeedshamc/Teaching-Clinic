# جلسه ۴ — JavaScript مدرن (ES2020+)

## اهداف یادگیری
- ES6+ features که در React/Next.js همه‌جا استفاده می‌شوند را بشناسید.
- Arrow functions، destructuring، spread، template literals را تمرین کنید.
- Optional chaining و nullish coalescing را بفهمید.

## پیش‌نیازها
- JavaScript پایه

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### فیچرهای کلیدی ES2020+

```js
// Arrow functions + implicit return
const add = (a, b) => a + b;

// Destructuring
const { name, age = 25 } = user;
const [first, ...rest] = items;

// Spread / Rest
const merged = { ...obj1, ...obj2 };
const combined = [...arr1, ...arr2];

// Template literals
const msg = `Hello ${name}, you are ${age}`;

// Optional chaining + nullish coalescing (خیلی مهم در Next.js)
user?.profile?.name        // undefined-safe
user?.profile?.name ?? "Guest"  // fallback

// Array methods (functional style — در React زیاد می‌بینید)
items.map(x => x * 2).filter(x => x > 10).reduce((a, b) => a + b, 0)

// Async/await (جلسه بعد عمیق)
const data = await fetch(url).then(r => r.json());
```

### Array methods در React
```jsx
// لیست کامپوننت‌ها
{users.map(user => <UserCard key={user.id} user={user} />)}

// فیلتر + map
{users.filter(u => u.active).map(u => <li key={u.id}>{u.name}</li>)}
```

## خطاهای رایج
1. `==` به‌جای `===` — همیشه strict equality.
2. فراموش `key` در `.map` — React warning.
3. `?.` را با `||` اشتباه گرفتن — `0 || "x"` با `0 ?? "x"` فرق دارد.

## کد جلسه
`src/` — تمرین‌های JS مدرن قابل اجرا با Node.

## جمع‌بندی
JS مدرن پایهٔ React است. جلسهٔ بعد async عمیق‌تر می‌شود.

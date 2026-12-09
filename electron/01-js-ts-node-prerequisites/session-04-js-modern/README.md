# جلسه ۴ — JavaScript مدرن (ES2020+)

## اهداف یادگیری
- `let`/`const` و block scoping
- Arrow functions
- Template literals
- Destructuring
- Spread/Rest
- Optional chaining و Nullish coalescing
- ES Modules (`import`/`export`)

## پیش‌نیازها
- آشنایی مقدماتی با JavaScript

## مدت زمان پیشنهادی
۶۰ دقیقه

## متغیرها: `let` و `const`

```js
const name = "Ali";        // ثابت — قابل تغییر نیست
let count = 0;             // متغیر — قابل تغییر
count = 5;

// var قدیمی است — به دلیل hoisting و function scope مشکل‌ساز است
// هرگز var استفاده نکنید
```

## Arrow Functions

```js
// قدیمی
function add(a, b) { return a + b; }
const addOld = function(a, b) { return a + b; };

// مدرن
const add = (a, b) => a + b;
const double = x => x * 2;
const noop = () => {};
```

> نکته: arrow function `this` خودش را bind نمی‌کند — در Electron Main Process معمولاً مشکلی نیست.

## Template Literals

```js
const name = "Sara";
const age = 25;
console.log(`Hello ${name}, you are ${age} years old`);
console.log(`Multi-line\nstring works too`);
```

## Destructuring

```js
// Object
const user = { name: "Ali", age: 30, city: "Tehran" };
const { name, age } = user;
const { city = "Unknown" } = user;  // default value

// Array
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first=1, second=2, rest=[3,4,5]

// Nested
const config = { db: { host: "localhost", port: 5432 } };
const { db: { host, port } } = config;
```

## Spread و Rest

```js
// Spread — باز کردن آرایه/آبجکت
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];  // [1,2,3,4,5]

const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 };  // {a:1, b:2}

// Rest — جمع‌آوری بقیه آرگومان‌ها
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4);  // 10
```

## Optional Chaining و Nullish Coalescing

```js
const user = { profile: { name: "Ali" } };

// optional chaining — اگر user.profile نباشد undefined برمی‌گرداند
console.log(user.profile?.name);        // "Ali"
console.log(user.profile?.address?.city); // undefined (بدون خطا)

// nullish coalescing — فقط null/undefined را چک می‌کند
const value = user.profile?.age ?? 18;  // 18 (اگر age نباشد)
const zero = 0 ?? 5;                     // 0 (صفر nullish نیست!)
const empty = "" ?? "default";           // "" (رشته خالی nullish نیست)
```

## ES Modules

```js
// utils.js
export function greet(name) {
  return `Hello ${name}`;
}

export const VERSION = "1.0.0";

export default function main() {
  console.log("main");
}

// app.js
import main, { greet, VERSION } from "./utils.js";

console.log(greet("World"));  // Hello World
console.log(VERSION);          // 1.0.0
main();
```

> در Electron Main Process می‌توانید از `import` استفاده کنید اگر `"type": "module"` در package.json باشد یا از `.mjs` استفاده کنید. در Renderer با Vite به‌صورت پیش‌فرض ESM است.

## کد جلسه

`src/modern.js` شامل همه این مفاهیم است. `src/utils.js` و `src/app.js` ماژول‌ها را نشان می‌دهند.

```bash
node src/modern.js
node src/app.js
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Cannot use import statement` | فایل `.js` بدون `"type": "module"` | `.mjs` کنید یا type را module بگذارید |
| `undefined is not a function` | فراموش کردن `()` یا destructuring اشتباه | چک کنید |
| `... is not iterable` | Spread روی non-iterable | مطمئن شوید آرایه/آبجکت است |

## جمع‌بندی

- `const` برای ثابت، `let` برای متغیر، هرگز `var`
- Arrow functions برای callbackها
- Template literals برای string interpolation
- Destructuring برای استخراج تمیز داده
- Optional chaining برای دسترسی امن به property تو در تو
- ES Modules برای ساختار ماژولار
- جلسه بعد: TypeScript

# پاسخ تمرین‌های جلسه ۴

## آسان

### ۱
```js
function formatUser({ name, age, city = "Unknown" }) {
  return `${name}, ${age} years old, from ${city}`;
}
console.log(formatUser({ name: "Ali", age: 30 }));
// Ali, 30 years old, from Unknown
```

### ۲
```js
// let → const جایی که مقدار تغییر نمی‌کند
const PI = 3.14;
let count = 0;  // count تغییر می‌کند، let می‌ماند
count++;
```

## متوسط

### ۳
```js
function deepMerge(target, source) {
  const result = { ...target };
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

const a = { user: { name: "Ali", age: 30 }, settings: { theme: "dark" } };
const b = { user: { age: 31 }, settings: { lang: "fa" } };
console.log(deepMerge(a, b));
// { user: { name: "Ali", age: 31 }, settings: { theme: "dark", lang: "fa" } }
```

### ۴
```js
const config = { app: { name: "MyApp", version: "1.0" } };
const port = config.server?.port ?? 3000;
const title = config.app?.name ?? "Untitled";
console.log(`${title} on port ${port}`);
```

## سخت

### ۵
```js
const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);

const double = x => x * 2;
const add10 = x => x + 10;
const square = x => x * x;

const transform = pipe(double, add10, square);
console.log(transform(5));  // ((5*2)+10)^2 = 400
```

### ۶
```js
const curry = (fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...nextArgs) => curried(...args, ...nextArgs);
  };
};

const add3 = (a, b, c) => a + b + c;
const curriedAdd = curry(add3);
console.log(curriedAdd(1)(2)(3));  // 6
console.log(curriedAdd(1, 2)(3));  // 6
```

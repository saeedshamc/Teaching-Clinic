# جلسه ۶ — Async/Await و Promises

## اهداف یادگیری
- Promise چیست و چرا
- `async`/`await` برای کد asynchronous تمیز
- `Promise.all`، `Promise.allSettled`، `Promise.race`
- Error handling در async code
- `setTimeout`/`setInterval` به‌صورت Promise
- Sequential در برابر Parallel execution

## پیش‌نیازها
- جلسه ۵: TypeScript

## مدت زمان پیشنهادی
۶۰ دقیقه

## Promise چیست؟

Promise یک آبجکت برای مقدار آینده (future value) است — یا موفق می‌شود (`resolve`) یا fail می‌شود (`reject`).

```js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("done"), 1000);
});

promise.then(result => console.log(result));
promise.catch(err => console.error(err));
```

## async/await — سینتکس مدرن

```js
async function fetchUser(id) {
  // مثل synchronous کد به نظر می‌رسد ولی async است
  const response = await fetch(`https://api.example.com/users/${id}`);
  const data = await response.json();
  return data;
}

// استفاده
fetchUser(1).then(user => console.log(user));
// یا در تابع async دیگر:
async function main() {
  const user = await fetchUser(1);
  console.log(user);
}
```

## خطاها در async code

```js
async function risky() {
  try {
    const result = await mightFail();
    return result;
  } catch (error) {
    console.error("Failed:", error);
    return null;
  } finally {
    console.log("Always runs");
  }
}
```

## چند Promise همزمان

```js
// Promise.all — همه باید موفق شوند
const [users, posts, comments] = await Promise.all([
  fetchUsers(),
  fetchPosts(),
  fetchComments(),
]);

// Promise.allSettled — منتظر همه می‌ماند حتی اگر بعضی fail شوند
const results = await Promise.allSettled([
  fetchUsers(),
  fetchPosts(),
  fetchComments(),
]);
results.forEach(result => {
  if (result.status === "fulfilled") {
    console.log(result.value);
  } else {
    console.log("Failed:", result.reason);
  }
});

// Promise.race — اولین یکی که تمام شود
const fastest = await Promise.race([
  fetchFromServer1(),
  fetchFromServer2(),
]);

// Promise.any — اولین موفق
const first = await Promise.any([
  fetchFromServer1(),
  fetchFromServer2(),
]);
```

## Sequential در برابر Parallel

```js
// Sequential — یکی بعد از دیگری
async function sequential() {
  const a = await fetchA();
  const b = await fetchB();
  const c = await fetchC();
  return [a, b, c];
}

// Parallel — همزمان
async function parallel() {
  const [a, b, c] = await Promise.all([
    fetchA(),
    fetchB(),
    fetchC(),
  ]);
  return [a, b, c];
}
```

## setTimeout/setInterval به‌صورت Promise

```js
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function demo() {
  console.log("Start");
  await delay(1000);
  console.log("After 1 second");
}
```

## AbortController — لغو درخواست

```js
const controller = new AbortController();

setTimeout(() => controller.abort(), 5000); // بعد از 5 ثانیه cancel

try {
  const response = await fetch(url, { signal: controller.signal });
  const data = await response.json();
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Request was aborted");
  }
}
```

## کد جلسه

`src/promises.js` — Promise basics
`src/async-await.js` — async/await patterns
`src/parallel.js` — parallel execution

```bash
node src/promises.js
node src/async-await.js
node src/parallel.js
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Cannot read property of undefined` | فراموش کردن `await` | قبل از استفاده `await` بگذارید |
| `Promise { <pending> }` در console | بدون `await` یا `.then` | `await` اضافه کنید |
| `Unhandled promise rejection` | catch ندارد | try/catch یا .catch اضافه کنید |

## جمع‌بندی

- `async`/`await` برای کد async تمیزتر از `.then()`
- `Promise.all` برای parallel، `allSettled` برای partial success
- همیشه `try/catch` برای error handling
- `AbortController` برای cancel کردن درخواست‌ها
- جلسه بعد: npm و package.json

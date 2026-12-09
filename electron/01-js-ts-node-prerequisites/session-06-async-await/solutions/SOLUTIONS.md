# پاسخ تمرین‌های جلسه ۶

## آسان

### ۱
```js
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

### ۲
```js
function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: `User ${id}` }), 2000);
  });
}
```

## متوسط

### ۳
```js
const requests = [1, 2, 3, 4, 5].map((id) => fetchUser(id));
const results = await Promise.all(requests);
console.log(results);
```

### ۴
```js
const results = await Promise.allSettled([
  fetchUser(1),
  fetchUser(-1), // fails
  fetchUser(3),
]);

results.forEach((r, i) => {
  if (r.status === "fulfilled") {
    console.log(`User ${i}: ${r.value.name}`);
  } else {
    console.log(`User ${i} failed: ${r.reason.message}`);
  }
});
```

## سخت

### ۵
```js
async function retry(fn, maxAttempts = 3, delayMs = 1000) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      console.log(`Attempt ${i + 1} failed, retrying...`);
      await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
    }
  }
}

// استفاده
const result = await retry(() => fetchUser(1), 3);
```

### ۶
```js
const controller = new AbortController();

setTimeout(() => controller.abort(), 3000);

try {
  const response = await fetch("https://api.example.com/data", {
    signal: controller.signal,
  });
  const data = await response.json();
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Request aborted after 3 seconds");
  }
}
```

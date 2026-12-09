# جلسه ۲۲ — IPC تایپ‌دار

## اهداف یادگیری
- تعریف contract مشترک بین main و renderer
- JSDoc typedef برای تایپ payloadها
- runtime validation روی داده‌های IPC
- channel naming convention
- TypeScript در Electron (مقدمه)

## پیش‌نیازها
- جلسه ۲۱: invoke/handle

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا IPC تایپ‌دار؟

بدون تایپ، هر دو طرف IPC می‌توانند دادهٔ اشتباه بفرستند و خطا دیر کشف شود. یک contract مشترک + validation این را حل می‌کند.

## Contract File

```js
// shared/ipc-contract.js — مشترک بین main و preload
/** @typedef {{name:string,age:number}} User */

const Channels = {
  USER_GET: "user:get",
  USER_SAVE: "user:save",
};

module.exports = { Channels };
```

## JSDoc Typedefs

```js
/**
 * @param {string} id
 * @returns {Promise<User|null>}
 */
async function getUser(id) { ... }
```

## Runtime Validation

```js
function validateUser(data) {
  if (typeof data?.name !== "string" || data.name.length > 100) {
    throw new Error("Invalid user name");
  }
  if (typeof data?.age !== "number" || data.age < 0 || data.age > 150) {
    throw new Error("Invalid age");
  }
  return { name: data.name.trim(), age: data.age };
}
```

## Naming Convention

`domain:action` — مثل `user:get`، `file:save`، `settings:update`. یکدست نگه دارید.

## کد جلسه
`src/` — اپ با contract + validation

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- channel name های ناسازگار بین preload و main
- validation فقط در یک طرف
- typedef بدون runtime check (typedef فقط در compile-time است)

## جمع‌بندی
- contract مشترک = single source of truth
- JSDoc برای تایپ در JS
- runtime validation همیشه لازم است
- جلسه بعد: MessagePort و MessageChannel

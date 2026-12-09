# پاسخ تمرین‌های جلسه ۲

## آسان

### ۱
```bash
cd src
npm install
npm start   # electron-forge start — Vite dev server + Electron
```

### ۲
```bash
cd minimal
npm install
npm start   # electron . — مستقیم بدون build step
```
تفاوت: Forge از Vite برای build استفاده می‌کند و HMR دارد؛ minimal فقط فایل‌ها را مستقیم لود می‌کند.

## متوسط

### ۳
```js
const win = new BrowserWindow({
  width: 1024,
  height: 768,
  title: "My App",
  // ...
});
```

### ۴
```js
makers: [
  new MakerZIP({}, ["darwin"]),
],
```

## سخت

### ۵
```json
"scripts": {
  "start": "electron-forge start",
  "package": "electron-forge package",
  "make": "electron-forge make",
  "build": "electron-forge package"
}
```

### ۶
```markdown
# My Electron App

## Setup
npm install

## Run
npm start

## Build
npm run make
```

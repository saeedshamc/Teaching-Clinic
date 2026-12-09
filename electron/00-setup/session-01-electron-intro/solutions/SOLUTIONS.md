# پاسخ تمرین‌های جلسه ۱

## آسان

### ۱
```bash
node -v   # v22.x.x یا مشابه
npm -v    # 10.x.x یا 11.x.x
```

### ۲
```bash
node src/hello.js
# خروجی باید شامل SESSION-01-OK باشد
```

## متوسط

### ۳
```js
const os = require("os");
console.log("CPUs:", os.cpus().length);
console.log("Total RAM:", (os.totalmem() / 1024 / 1024 / 1024).toFixed(1), "GB");
console.log("Free RAM:", (os.freemem() / 1024 / 1024 / 1024).toFixed(1), "GB");
```

### ۴
```bash
nvm install 20
nvm install 22
nvm use 20
node -v   # v20.x.x
nvm use 22
node -v   # v22.x.x
```

## سخت

### ۵
```bash
nvm alias default lts/*
# هر بار ترمینال جدید باز کنید، node -v نسخه LTS را نشان می‌دهد
```

### ۶
```js
const major = parseInt(process.versions.node.split(".")[0], 10);
if (major < 20) {
  console.error("Node.js >= 20 required");
  process.exit(1);
}
console.log("Environment OK");
```

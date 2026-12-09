# جلسه ۴۶ — فایل و safeStorage (رمزنگاری)

## اهداف یادگیری
- `safeStorage` برای encryption در Electron
- encryptString/decryptString
- isEncryptionAvailable
- فایل‌های JSON/CSV
- file watching با fs.watch
- secure file storage pattern

## پیش‌نیازها
- جلسه ۴۵: IndexedDB

## مدت زمان پیشنهادی
۴۵ دقیقه

## safeStorage

```js
const { safeStorage } = require("electron");

if (safeStorage.isEncryptionAvailable()) {
  const encrypted = safeStorage.encryptString("secret data");
  // encrypted = Buffer
  
  const decrypted = safeStorage.decryptString(encrypted);
  // "secret data"
} else {
  console.log("Encryption not available on this platform");
}
```

## ذخیرهٔ فایل رمزنگاری‌شده

```js
function saveSecret(filePath, data) {
  const encrypted = safeStorage.encryptString(JSON.stringify(data));
  fs.writeFileSync(filePath, encrypted);
}

function loadSecret(filePath) {
  const encrypted = fs.readFileSync(filePath);
  const decrypted = safeStorage.decryptString(encrypted);
  return JSON.parse(decrypted);
}
```

## File Watching

```js
fs.watch(filePath, (eventType, filename) => {
  console.log(`${eventType}: ${filename}`);
  // reload file
});
```

## کد جلسه
`src/` — password manager با safeStorage

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- decryptString روی دادهٔ غیررمزنگاری → error
- encryption key روی platform متفاوت → نمی‌توان decrypt کرد
- safeStorage فقط در main کار می‌کند

## جمع‌بندی
- safeStorage = OS-level encryption
- encrypt/decrypt برای sensitive data
- fs برای file operations
- جلسه بعد: JSON/Config storage

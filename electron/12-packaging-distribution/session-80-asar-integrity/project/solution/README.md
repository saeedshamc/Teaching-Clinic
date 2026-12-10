# پاسخ پروژه

از `@electron/asar` API استفاده کنید:
```js
const asar = require('@electron/asar');
await asar.createPackage(src, dest);
const files = asar.listPackage(asarPath);
asar.extractFile(asarPath, filename);
```
برای checksum: `crypto.createHash('sha256').update(fs.readFileSync(asarPath)).digest('hex')`

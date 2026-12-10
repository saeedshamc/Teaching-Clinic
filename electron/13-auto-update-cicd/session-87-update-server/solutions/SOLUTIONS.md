# پاسخ‌ها

## آسان
1. `cd src && npm run server` → `curl http://localhost:3000/latest.yml`
2. ```yaml
   version: 1.0.2
   files:
     - url: Session87-Setup-1.0.2.exe
       sha512: NEW_HASH
       size: 12345678
   path: Session87-Setup-1.0.2.exe
   sha512: NEW_HASH
   ```

## متوسط
3. ```js
   // S3 upload example
   const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
   const s3 = new S3Client({});
   await s3.send(new PutObjectCommand({
     Bucket: 'my-updates', Key: fileName, Body: fs.readFileSync(filePath)
   }));
   ```
4. ```js
   // client/main.js
   autoUpdater.setFeedURL({
     provider: "generic",
     url: `${UPDATE_SERVER}/myapp/beta/`,
   });
   ```

## سخت
5. ```js
   const requests = new Map();
   // rate limit: max 10 requests per minute per IP
   ```
6. ```js
   // autoUpdater verifies sha512 automatically
   // for custom verification:
   autoUpdater.on("update-available", (info) => {
     // info.sha512 contains expected hash
   });
   ```

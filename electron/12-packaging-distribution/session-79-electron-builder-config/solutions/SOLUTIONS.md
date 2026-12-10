# پاسخ‌ها

## آسان
1. ```yaml
   appId: com.yourname.yourapp
   productName: Your App Name
   ```
2. ```yaml
   asarUnpack:
     - "**/*.node"
     - "node_modules/better-sqlite3/**/*"
   ```

## متوسط
3. ```yaml
   fileAssociations:
     - ext: txt
       name: Text Document
       role: Editor
   ```
4. ```yaml
   protocols:
     - name: MyApp
       schemes: [myapp]
   ```

## سخت
5. ```js
   exports.default = async (context) => {
     const fs = require('fs');
     const path = require('path');
     fs.writeFileSync(
       path.join(context.appOutDir, 'BUILD_INFO.txt'),
       `Built at: ${new Date().toISOString()}\nVersion: ${context.packager.appInfo.version}`
     );
   };
   ```
6. ```yaml
   artifactName: "${productName}-${version}-${os}-${arch}-${buildNumber}.${ext}"
   # و در package.json: "buildNumber": "$(git rev-list --count HEAD)"
   ```

# پاسخ‌ها

## آسان
1. `appId`, `productName`, `maintainer` را تغییر دهید
2. ```yaml
   maintainer: "Your Name <you@example.com>"
   ```

## متوسط
3. ```yaml
   desktop:
     entry:
       Name: My App
       Categories: Utility;Development;
       Keywords: myapp;tool;
   ```
4. ```yaml
   artifactName: "${productName}-${version}-${arch}.${ext}"
   # در هر section:
   appImage:
     artifactName: "${productName}-${version}-linux-${arch}.AppImage"
   deb:
     artifactName: "${productName}_${version}_${arch}.deb"
   ```

## سخت
5. ```yaml
   linux:
     target: [AppImage, deb, rpm, snap]
   snap:
     # snapcraft.yaml config
   ```
6. ```js
   // afterPack.js
   exports.default = async (context) => {
     const fs = require('fs');
     const path = require('path');
     fs.copyFileSync('resources/extra.dat',
       path.join(context.appOutDir, 'resources', 'extra.dat'));
   };
   ```

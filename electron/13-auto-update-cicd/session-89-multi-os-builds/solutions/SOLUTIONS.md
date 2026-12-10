# پاسخ‌ها

## آسان
1. ```yaml
   win:
     target:
       - target: nsis
         arch: [x64, arm64]
   ```
2. `npm run dist:win` روی ویندوز → `dist/*-x64.exe` و `dist/*-arm64.exe`

## متوسط
3. ```bash
   npx electron-builder --mac --universal
   # یا
   npx electron-builder --mac --x64 --arm64
   ```
4. ```yaml
   linux:
     target:
       - target: AppImage
         arch: [x64, arm64]
   ```

## سخت
5. ```yaml
   on:
     workflow_dispatch:
       inputs:
         platform:
           description: 'Platform to build'
           required: true
           default: 'all'
           type: choice
           options: [all, win, mac, linux]
   ```
6. `latest.yml` شامل هر arch جداگانه است

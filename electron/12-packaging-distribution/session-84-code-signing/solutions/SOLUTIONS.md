# پاسخ‌ها

## آسان
1. `cp .env.example .env` و مقادیر را پر کنید
2. ```yaml
   win:
     certificateFile: build/cert.pfx
     certificatePassword: ${env.CERT_PASSWORD}
   ```

## متوسط
3. ```js
   function signLinux(debPath) {
     execSync(`dpkg-sig --sign builder ${debPath}`);
   }
   ```
4. ```yaml
   win:
     signingHashAlgorithms: [sha256]
     # timestamp is automatic in electron-builder
   ```

## سخت
5. ```yaml
   # .github/workflows/release.yml
   - name: Sign
     env:
       CSC_LINK: ${{ secrets.CERT_BASE64 }}
       CSC_KEY_PASSWORD: ${{ secrets.CERT_PASSWORD }}
     run: npx electron-builder --publish always
   ```
6. ```js
   const { execSync } = require('child_process');
   execSync(`signtool verify /pa "${file}"`);
   execSync(`codesign --verify --deep --strict "${file}"`);
   ```

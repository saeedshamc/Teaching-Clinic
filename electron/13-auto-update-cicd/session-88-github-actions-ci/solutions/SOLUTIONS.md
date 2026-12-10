# پاسخ‌ها

## آسان
1. `owner`/`repo` در `electron-builder.yml` را تغییر دهید
2. ```yaml
   - name: Run tests
     run: npm test
   ```

## متوسط
3. Cache حذف → build کندتر (~۲-۳ دقیقه difference)
4. `fail-fast: true` → اگر یک OS fail شود، بقیه cancel می‌شوند

## سخت
5. ```yaml
   env:
     WIN_CSC_LINK: ${{ secrets.WIN_CERT }}
     WIN_CSC_KEY_PASSWORD: ${{ secrets.WIN_CERT_PASSWORD }}
     CSC_LINK: ${{ secrets.MAC_CERT }}
     CSC_KEY_PASSWORD: ${{ secrets.MAC_CERT_PASSWORD }}
   ```
6. ```yaml
   on:
     workflow_dispatch:
     push:
       tags: ['v*']
   ```

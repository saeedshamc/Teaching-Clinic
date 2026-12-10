# پاسخ‌ها

## آسان
1. `npm run check` → version + breaking change scan
2. `breaking-changes.md` → comprehensive list per version

## متوسط
3. `npm outdated` → shows if Electron update available
4. `node scripts/migrate.js` → scans for legacy patterns

## سخت
5. ```yaml
   # .github/workflows/check.yml
   - name: Check for breaking changes
     run: node scripts/migrate.js
   ```
6. برای هر pattern در `migrate.js` یک fix function بنویسید

# پروژه جلسه ۹۴ — filesort CLI

## صورت مسئله
یک CLI tool به نام `filesort` بسازید که:

1. فایل‌ها را در یک directory بر اساس پسوند مرتب کند
2. `--dry-run` flag داشته باشد
3. `--verbose` flag داشته باشد
4. خروجی JSON یا text داشته باشد
5. رنگ ANSI برای خروجی
6. exit code مناسب برای error handling

##rubric ارزیابی
- [ ] `optparse` برای argument parsing
- [ ] `--dry-run` کار می‌کند
- [ ] `--verbose` کار می‌کند
- [ ] `--format json` کار می‌کند
- [ ] ANSI colors در خروجی
- [ ] exit code 0 برای success، 1 برای error

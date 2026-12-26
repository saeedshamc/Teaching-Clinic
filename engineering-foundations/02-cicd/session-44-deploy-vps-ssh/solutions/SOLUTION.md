# راه‌حل تمرین‌های جلسهٔ ۴۴

```bash
# تست health-check
python -m http.server 8080 &
bash src/health-check.sh http://localhost:8080 5 1
# rollback test: دو release بسازید و rollback.sh را اجرا کنید
```

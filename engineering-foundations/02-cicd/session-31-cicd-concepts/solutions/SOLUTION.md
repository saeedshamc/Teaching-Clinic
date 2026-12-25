# راه‌حل تمرین‌های جلسهٔ ۳۱

## آسان
```bash
cd src && bash mini-ci.sh
# lint → test → build → package → mini-app.tar.gz
```

## متوسط
```bash
# test.js را عمداً fail کنید (assert(false)) → build اجرا نمی‌شود چون set -e
# security scan stage:
stage "security-scan"
grep -rn "TODO\|FIXME\|XXX" app/ && echo "warnings found" || echo "clean"
```

## سخت
```bash
SHA=$(git rev-parse --short HEAD)
tar -czf "../mini-app-$SHA.tar.gz" -C dist .
```

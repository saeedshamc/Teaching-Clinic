# پاسخ تمرین‌ها — جلسه ۸۵

## آسان
۱. build را برای standalone server آماده می‌کند — بدون node_modules کامل.
۲. image کوچک‌تر — فقط runtime dependencies.

## متوسط
۳. `node_modules`, `.next`, `.env` را exclude کنید.
۴. `docker-compose.yml` با `app` و `db` services.

## سخت
۵. `--mount=type=cache` برای npm ci.
۶. GitHub Actions با `docker/build-push-action`.

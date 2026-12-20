# تمرین‌های جلسهٔ ۱۴۳

## آسان
۱. `USER $APP_UID` را به runtime stage اضافه کنید (non-root).
۲. `.dockerignore` را کامل کنید با `TestResults/`, `*.md`, `.github/`.

## متوسط
۳. `HEALTHCHECK` instruction را مستقیم در Dockerfile اضافه کنید.
۴. یک `docker-compose.yml` با database service (PostgreSQL) اضافه کنید که app به آن وصل شود.

## سخت
۵. یک `.github/workflows/docker.yml` بنویسید که image را build و به GitHub Container Registry push کند.
۶. `dotnet publish` را با `--self-contained false` و trimming مقایسه کنید.

# راه‌حل تمرین‌های جلسهٔ ۴۱

```bash
docker build -t app:test .
docker run --rm app:test
bash image-check.sh app:test
```

multi-arch: `docker buildx build --platform linux/amd64,linux/arm64 -t app:multi . --push`

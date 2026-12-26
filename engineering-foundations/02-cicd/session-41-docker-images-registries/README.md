# جلسهٔ ۴۱ — Docker Images و Registries در CI/CD

## اهداف یادگیری
- build و push Docker image در pipeline
- tagging strategy: latest، semver، SHA، branch
- registries: Docker Hub، GHCR، GitLab Registry
- multi-stage builds و image size

## پیش‌نیازها
- session-30 (docker deploy)، session-33 (Actions)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرخهٔ image در CI/CD

```
commit → docker build → tag → push to registry → deploy pulls → run
```

هر commit یک image یکتا — **immutable infrastructure**.

## مبحث ۲ — tagging strategy

```bash
# SHA tag — unique per commit
docker build -t ghcr.io/org/app:${GITHUB_SHA::7} .

# semver — برای releases
docker build -t ghcr.io/org/app:1.2.3 .

# branch tag — برای environments
docker build -t ghcr.io/org/app:main .

# latest — فقط برای dev (خطرناک برای prod)
docker build -t ghcr.io/org/app:latest .
```

Best practice: **هرگز `latest` در production استفاده نکنید** — tag باید deterministic باشد.

## مبحث ۳ — multi-stage build

```dockerfile
# build stage
FROM node:22 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# runtime stage — فقط dist
FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

مزایا: image نهایی کوچک (بدون devDependencies، بدون source).

## مبحث ۴ — GitHub Actions: build & push

```yaml
- uses: docker/setup-buildx-action@v3
- uses: docker/login-action@v3
  with:
    registry: ghcr.io
    username: ${{ github.actor }}
    password: ${{ secrets.GITHUB_TOKEN }}
- uses: docker/build-push-action@v6
  with:
    context: .
    push: true
    tags: |
      ghcr.io/${{ github.repository }}:${{ github.sha }}
      ghcr.io/${{ github.repository }}:latest
    cache-from: type=gha
    cache-to: type=gha,mode=max
```

`type=gha` cache در GitHub Actions storage — سریع‌ترین راه.

## مبحث ۵ — GitLab CI: build & push

```yaml
build-image:
  stage: build
  image: docker:24
  services: [docker:24-dind]
  script:
    - docker login -u $CI_REGISTRY_USER -p $CI_REGISTRY_PASSWORD $CI_REGISTRY
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
```

GitLab variables خودکار: `CI_REGISTRY`، `CI_REGISTRY_USER`، `CI_REGISTRY_PASSWORD`، `CI_REGISTRY_IMAGE`.

## مبحث ۶ — پیاده‌سازی

`src/Dockerfile` — multi-stage Node app.
`src/gha-docker.yml` — GitHub Actions build+push.
`src/gitlab-docker.yml` — GitLab CI build+push.
`src/image-check.sh` — بررسی image size و layers.

## کد
- Dockerfile + دو workflow + check script

**توجه:** docker daemon در این محیط نیست — `docker build` اجرا نشد. Dockerfile syntax-level verify شد. برای اجرای واقعی Docker لازم است.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| image بزرگ | همه‌چیز در یک stage | multi-stage build |
| push denied | auth | login قبل از push |
| layer cache miss | COPY . . زود | COPY package*.json اول |
| latest در prod | tag اشتباه | SHA/semver tags |
| secret در image | .env در COPY | .dockerignore |

## بهترین Practices
- [ ] multi-stage برای image کوچک
- [ ] SHA tag برای هر commit
- [ ] semver tag برای releases
- [ ] `.dockerignore` برای secrets/large files
- [ ] registry scan (Trivy — جلسهٔ بعد)
- [ ] image signing (cosign — جلسهٔ ۴۹)

## جمع‌بندی

Build و push image در هر دو CI system را پوشش دادید — registry و tagging strategy مهم‌ترین بخش است.

**جلسهٔ بعدی:** session-42 — Test/Lint Pipelines با Coverage و Quality Gates

## لینک‌های مرتبط
- session-30 — docker deploy دستی
- session-44 — deploy روی VPS

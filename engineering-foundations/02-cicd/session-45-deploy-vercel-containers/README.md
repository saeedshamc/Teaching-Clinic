# جلسهٔ ۴۵ — Deploy روی Vercel و Containerها

## اهداف یادگیری
- Vercel deploy از GitHub Actions
- Vercel CLI و Git integration
- container deploy به Kubernetes/Docker Swarm
- environment variables در Vercel

## پیش‌نیازها
- session-33 تا 44

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — Vercel

Vercel برای Next.js/React/Node serverless apps عالی است — zero-config deploy از Git.

دو راه deploy:
1. **Git integration** — push به main → Vercel خودکار deploy می‌کند
2. **CLI/API** — `vercel deploy` از هر جا

## مبحث ۲ — GitHub Actions → Vercel

```yaml
deploy:
  needs: build
  runs-on: ubuntu-latest
  environment: production
  steps:
    - uses: actions/checkout@v4
    - uses: amondnet/vercel-action@v25
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
        vercel-args: '--prod'
```

secrets لازم:
- `VERCEL_TOKEN` — از vercel.com/account/tokens
- `VERCEL_ORG_ID` و `VERCEL_PROJECT_ID` — از `.vercel/project.json` بعد `vercel link`

## مبحث ۳ — Vercel CLI محلی

```bash
npm i -g vercel
vercel login
vercel link              # project را به repo وصل می‌کند
vercel env add API_KEY production   # env var
vercel --prod            # deploy به production
```

## مبحث ۴ — Container deploy به Kubernetes

برای appهایی که Vercel پشتیبانی نمی‌کند یا نیاز به control بیشتر:

```yaml
# k8s deployment
apiVersion: apps/v1
kind: Deployment
metadata: {name: app}
spec:
  replicas: 3
  selector: {matchLabels: {app: myapp}}
  template:
    metadata: {labels: {app: myapp}}
    spec:
      containers:
        - name: app
          image: ghcr.io/org/app:${IMAGE_TAG}
          ports: [{containerPort: 3000}]
          envFrom:
            - secretRef: {name: app-secrets}
---
apiVersion: v1
kind: Service
metadata: {name: app}
spec:
  selector: {app: myapp}
  ports: [{port: 80, targetPort: 3000}]
```

Deploy با kubectl:

```bash
kubectl set image deployment/app app=ghcr.io/org/app:$SHA
kubectl rollout status deployment/app
kubectl rollout undo deployment/app   # rollback
```

## مبحث ۵ — Docker Swarm (ساده‌تر از k8s)

```bash
docker stack deploy -c docker-compose.yml myapp
# update
docker service update --image app:$SHA myapp_web
# rollback
docker service rollback myapp_web
```

## مبحث ۶ — پیاده‌سازی

`src/vercel-deploy.yml` — GitHub Actions → Vercel.
`src/k8s/deployment.yaml` — Kubernetes manifests.
`src/docker-compose.prod.yml` — Swarm-ready compose.
`src/deploy-targets.md` — مقایسهٔ_targetها.

## کد
- workflow + k8s manifest + compose + comparison doc

**توجه:** Vercel/K8s واقعی در دسترس نیست — فقط config و manifest نوشته شد.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Vercel deploy fail | token/env اشتباه | `vercel env ls` چک کنید |
| k8s image pull fail | registry auth | imagePullSecret |
| env vars در k8s نیست | secret تعریف نشده | `kubectl create secret` |
| rolling update downtime | probe اشتباه | liveness/readiness probes |
| Vercel cold start | serverless | edge functions یا k8s |

## بهترین Practices
- [ ] Vercel برای frontend/Next.js — Git integration ساده‌ترین راه
- [ ] k8s برای backend/long-running processes
- [ ] environment variables در secrets store، نه در کد
- [ ] health probes برای k8s
- [ ] image tag immutable (SHA نه latest)

## جمع‌بندی

سه target deploy را پوشش دادید — Vercel (serverless)، Kubernetes (containers)، Docker Swarm (ساده).

**جلسهٔ بعدی:** session-46 — Release Automation: Semver، Changelog، Tags

## لینک‌های مرتبط
- session-44 — VPS deploy
- session-47 — deployment strategies
- `android-kotlin-compose/27-publishing` — mobile release

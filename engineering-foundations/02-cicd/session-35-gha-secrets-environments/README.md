# جلسهٔ ۳۵ — GitHub Actions: Secrets، Environments و Variables

## اهداف یادگیری
- secrets در GitHub: ذخیره، mask شدن، scopes
- environments برای deploy gates (staging/prod)
- variables (vars) برای config غیرحساس
- protection rules روی environments

## پیش‌نیازها
- session-33، 34

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — سه لایهٔ config

| نوع | چه برای | دسترسی در workflow |
|---|---|---|
| **Secrets** | پسورد، token، API key | `${{ secrets.NAME }}` — masked در log |
| **Variables** | URL، flag، version | `${{ vars.NAME }}` — قابل مشاهده |
| **Environment secrets** | secret مخصوص یک محیط | فقط وقتی `environment:` تنظیم شود |

## مبحث ۲ — secrets

```yaml
jobs:
  deploy:
    steps:
      - run: echo "deploying with ${{ secrets.DEPLOY_KEY }}"
        # GitHub خودش در log به صورت *** نشان می‌دهد
```

- secrets هرگز در کد commit نمی‌شوند — در Settings → Secrets
- Organization secrets قابل share بین repoها
- Dependabot secrets جداگانه برای dependency updates

## مبحث ۳ — environments

```yaml
deploy-staging:
  runs-on: ubuntu-latest
  environment: staging          # protection rules اینجا اعمال می‌شود
  steps: [...]

deploy-prod:
  runs-on: ubuntu-latest
  environment: production       # نیازمند approval!
  steps: [...]
```

Protection rules که می‌توانید روی environment بگذارید:
- **Required reviewers** — قبل از deploy باید approve شود
- **Wait timer** — مثلاً ۵ دقیقه delay
- **Deployment branches** — فقط main
- **Environment secrets** — secret فقط در این environment در دسترس است

این همان چیزی است که «manual approval برای production» را پیاده می‌کند.

## مبحث ۴ — variables

```yaml
env:
  API_URL: ${{ vars.API_URL }}
  LOG_LEVEL: ${{ vars.LOG_LEVEL || 'info' }}
```

- در Settings → Variables
- برای config قابل‌مشاهده (نه حساس)
- می‌توان per-environment هم تعریف کرد

## مبحث ۵ — پیاده‌سازی

`src/deploy.yml` — workflow با دو environment:

```yaml
name: Deploy
on: {push: {branches: [main]}}
jobs:
  staging:
    environment: staging
    steps:
      - run: echo "deploy to staging using ${{ secrets.STAGING_KEY }}"
  production:
    needs: staging
    environment: production      # approval required
    steps:
      - run: echo "deploy to prod using ${{ secrets.PROD_KEY }}"
```

`src/secret-scan.py` — اسکنر ساده برای secrets لو رفته در workflow files.

## کد
- `src/deploy.yml` — environment-based deploy
- `src/secret-scan.py` + `test_secret_scan.py` — تست‌شده

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| secret در log دیده می‌شود | format اشتباه یا multiline | GitHub mask می‌کند ولی base64 نکنید |
| env secret در دسترس نیست | environment ست نشده | `environment:` را در job بگذارید |
| approval نمی‌آید | protection rule تنظیم نشده | Settings → Environments |
| variable قدیمی | نام عوض شده | vars را version-control ذهنی نگه دارید |
| secret در PR از fork | pull_request از fork | secrets در fork PR در دسترس نیست (خوب است) |

## بهترین Practices
- [ ] secrets فقط در Settings، هرگز در yaml
- [ ] environment برای هر محیط deploy
- [ ] least-privilege: secret فقط جایی که لازم است
- [ ] rotate secrets به‌صورت دوره‌ای
- [ ] vars برای config، secrets برای sensitive

## جمع‌بندی

سه لایهٔ config را یاد گرفتید — secrets برای sensitive، vars برای config، environments برای deploy gates با approval.

**جلسهٔ بعدی:** session-36 — Reusable Workflows و Composite Actions

## لینک‌های مرتبط
- `dotnet/19-devops-cloud` — secrets در pipelineهای دات‌نت
- session-49 — pipeline security (OIDC)

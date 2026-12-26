# جلسهٔ ۳۸ — GitLab CI: Basics

## اهداف یادگیری
- `.gitlab-ci.yml` ساختار و syntax
- stages و jobs
- `rules` و `only/except` برای conditional jobs
- artifacts در GitLab

## پیش‌نیازها
- session-33 (GitHub Actions — برای مقایسه)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — GitLab CI vs GitHub Actions

| | GitLab CI | GitHub Actions |
|---|---|---|
| file | `.gitlab-ci.yml` (یک فایل ریشه) | `.github/workflows/*.yml` |
| مدل | stages → jobs sequential per stage | jobs مستقل، `needs:` برای dependency |
| runners | GitLab runners (shared/specific) | GitHub-hosted/self-hosted |
| includes | `include:` برای templateها | reusable workflows |

GitLab CI **stage-oriented** است: همهٔ jobهای یک stage باید قبل از stage بعد تمام شوند.

## مبحث ۲ — ساختار پایه

```yaml
# .gitlab-ci.yml
stages: [lint, test, build, deploy]

lint:
  stage: lint
  image: node:22
  script:
    - npm ci
    - npm run lint

test:
  stage: test
  image: node:22
  script:
    - npm test

build:
  stage: build
  script:
    - npm run build
  artifacts:
    paths: [dist/]
    expire_in: 1 week
```

- `stages` سراسری تعریف می‌شود
- هر job به یک stage belong می‌کند
- `image:` Docker image برای job
- `script:` دستورات shell

## مبحث ۳ — rules برای conditional

```yaml
deploy-prod:
  stage: deploy
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
    - if: '$CI_COMMIT_TAG'
```

متغیرهای built-in: `CI_COMMIT_BRANCH`، `CI_COMMIT_TAG`، `CI_PIPELINE_SOURCE`، `CI_MERGE_REQUEST_IID`.

```yaml
test:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == "main"
    - when: never    # بقیه skip
```

## مبحث ۴ — variables و artifacts

```yaml
test:
  variables:
    NODE_ENV: test
  artifacts:
    paths: [coverage/]
    reports:
      junit: junit.xml        # GitLab test report
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
```

## مبحث ۵ — پیاده‌سازی

`src/.gitlab-ci.yml` — pipeline کامل Node app.
`src/gitlab-lint.py` — validator ساده برای syntax و ساختار.
`src/app/` — Node app نمونه.

## کد
- `.gitlab-ci.yml` نمونه کامل
- validator + tests

**توجه:** GitLab runner در این محیط نیست — فقط yaml validate می‌شود. برای اجرای واقعی نیاز به GitLab instance (gitlab.com یا self-hosted) و runner دارید.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| job stuck در pending | runner ندارد/tag اشتباه | Settings → Runners |
| image pull fail | image ناموجود/private | image درست + credentials |
| artifacts گم می‌شوند | expire_in کوتاه | retention مناسب |
| rules اشتباه | condition syntax | `gitlab-ci-local` برای dry-run |
| YAML parse error | tab به‌جای space | همیشه spaces |

## بهترین Practices
- [ ] stages منطقی: lint → test → build → deploy
- [ ] rules به‌جای only/except (only/except deprecated)
- [ ] artifacts با expire_in مناسب
- [ ] image pin با version
- [ ] `needs:` (GitLab 14.2+) برای DAG-like parallelism

## جمع‌بندی

GitLab CI را با stage model و rules آموختید — در جلسه‌های بعدی cache، environments، includes و runners.

**جلسهٔ بعدی:** session-39 — GitLab CI: Cache، Environments، Includes

## لینک‌های مرتبط
- session-33 — GitHub Actions برای مقایسه
- `dotnet/19-devops-cloud` — Azure DevOps pipelines

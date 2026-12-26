# جلسهٔ ۳۹ — GitLab CI: Cache، Environments و Includes

## اهداف یادگیری
- cache در GitLab CI برای dependencies
- environments و deployment tracking
- `include:` برای reusable templates (local و remote)
- `extends` و `!reference` برای DRY

## پیش‌نیازها
- session-38 (GitLab CI basics)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Cache

```yaml
test:
  image: node:22
  cache:
    key: $CI_COMMIT_REF_SLUG
    paths:
      - node_modules/
      - .npm/
  before_script:
    - npm ci --cache .npm --prefer-offline
```

- `key` معمولاً branch-based تا بین branchها share نشود
- cache per-job یا global (`default:` یا top-level)
- `cache: {}` برای disable
- GitLab cache روی S3/minio یا local storage — runner dependent

## مبحث ۲ — Environments

```yaml
deploy-staging:
  stage: deploy
  environment:
    name: staging
    url: https://staging.example.com
  script:
    - ./deploy.sh staging

deploy-prod:
  stage: deploy
  environment:
    name: production
    url: https://example.com
  script:
    - ./deploy.sh prod
```

- هر deploy در GitLab UI زیر Environments دیده می‌شود
- `url` لینک مستقیم به محیط
- می‌توانید manual approval بگذارید: `when: manual`

## مبحث ۳ — Include

```yaml
include:
  - local: '/templates/node.yml'           # فایل در repo
  - remote: 'https://gitlab.com/org/templates/raw/main/python.yml'
  - project: 'org/templates'               # repo دیگر
    ref: main
    file: '/templates/go.yml'
  - template: 'Jobs/SAST.gitlab-ci.yml'    # GitLab built-in template
```

## مبحث ۴ — Extends و !reference

```yaml
.node-base: &node-base
  image: node:22
  cache:
    key: $CI_COMMIT_REF_SLUG
    paths: [node_modules/]

test:
  <<: *node-base          # YAML anchor merge
  script: [npm ci, npm test]
```

یا `extends`:

```yaml
.test-base:
  stage: test
  script: [npm ci]

unit-test:
  extends: .test-base
  script: [npm test]
```

`.test-base` (با نقطه) = hidden job — اجرا نمی‌شود ولی به اشتراک گذاشته می‌شود.

`!reference` برای استفاده از section خاص:

```yaml
setup:
  script:
    - npm ci

test:
  script:
    - !reference [.setup, script]
    - npm test
```

## مبحث ۵ — پیاده‌سازی

`src/.gitlab-ci.yml` — pipeline با cache + environment + include local template.
`src/templates/node.yml` — template قابل include.
`src/gitlab_lint.py` — validator گسترش‌یافته.

## کد
- فایل‌های بالا + validator

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cache همیشه miss | key عوض می‌شود | key ثابت per branch |
| include fail | path اشتباه | local path باید `/` شروع شود |
| extends circular | A extends B extends A | graph را چک کنید |
| environment duplicate | name تکراری | name یکتا |
| hidden job اجرا شد | نام بدون نقطه | `.hidden` convention |

## بهترین Practices
- [ ] cache برای node_modules/pip cache
- [ ] environments برای هر deploy target
- [ ] include برای sharing بین repoها
- [ ] hidden jobs با `.` prefix
- [ ] `!reference` برای scriptهای تکراری

## جمع‌بندی

Cache، environments و includeها را پوشش دادید — GitLab CI حالا reusable و environment-aware است.

**جلسهٔ بعدی:** session-40 — GitLab CI Runners پیشرفته

## لینک‌های مرتبط
- session-38 — basics
- session-36 — reusable workflows در GitHub (معادل include)

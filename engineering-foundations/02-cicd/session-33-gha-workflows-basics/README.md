# جلسهٔ ۳۳ — GitHub Actions: Workflows Basics

## اهداف یادگیری
- ساختار workflow: `on`، `jobs`، `steps`، `runs-on`
- triggers: push، pull_request، schedule، workflow_dispatch
- steps با `uses` (actions) و `run` (shell)
- env vars، `${{ }}` expressions، artifacts مقدماتی

## پیش‌نیازها
- session-31 (pipeline)، session-32 (branching)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — workflow file کجاست؟

```
.github/workflows/ci.yml
```

هر `.yml` در آن پوشه یک workflow مستقل است.

## مبحث ۲ — ساختار پایه

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: {node-version: 22}
      - run: npm ci
      - run: npm test
```

- `on` = trigger
- `jobs.<id>` = واحد اجرای موازی (هر job یک VM تازه)
- `steps` = دستورها داخل job
- `runs-on` = runner image

## مبحث ۳ — expressions و context

```yaml
run: echo "commit is ${{ github.sha }}"
env:
  NODE_ENV: ${{ vars.NODE_ENV || 'production' }}
```

Contextهای مهم: `github`، `env`، `job`، `steps`، `secrets`، `vars`، `matrix`.

## مبحث ۴ — پیاده‌سازی

`src/ci.yml` — یک workflow کامل برای پروژهٔ Node:

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: {node-version-file: '.nvmrc', cache: 'npm'}
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

## مبحث ۵ — triggers پیشرفته

```yaml
on:
  push:
    branches: [main]
    paths: ['src/**', '!src/**/*.md']   # فقط تغییرات مرتبط
  pull_request:
    types: [opened, synchronize, reopened]
  schedule:
    - cron: '0 3 * * *'                  # شبانه
  workflow_dispatch:                      # manual trigger
    inputs:
      env: {type: choice, options: [staging, prod]}
```

## مبحث ۶ — verification در این محیط

`actionlint` نصب نیست — به‌جای آن `src/validate-workflow.py` یک validator ساده می‌نویسیم:
- YAML parse
- `on` و `jobs` موجود
- هر job `runs-on` دارد
- stepها یا `uses` دارند یا `run`

و روی همهٔ workflowهای این دوره اجرا می‌شود.

## کد
- `src/ci.yml` — workflow نمونه
- `src/validate-workflow.py` — validator (pytest tests)
- `src/app/` — اپ Node نمونه برای CI

**توجه:** workflow روی GitHub واقعی اجرا نشد — فقط syntax و logic validate شد. برای اجرای واقعی باید repo را به GitHub push کنید.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| workflow اجرا نمی‌شود | syntax YAML غلط | yamllint / actionlint |
| `npm ci` fail | package-lock نیست | `npm install` یا lock commit کنید |
| secret در log | `echo $SECRET` | GitHub خودکار mask می‌کند ولی print نکنید |
| job timeout | test hang | `timeout-minutes` بگذارید |
| matrix explosion | dimension زیاد | limit کنید |

## بهترین Practices checklist
- [ ] workflow روی PR هم اجرا شود
- [ ] `actions/*` را با major version pin کنید (@v4)
- [ ] cache برای dependencies
- [ ] timeout برای هر job
- [ ] fail-fast برای matrix

## جمع‌بندی

یک workflow GitHub Actions کامل ساختید. در جلسات بعدی: matrix، caching، artifacts، secrets، environments، reusable workflows.

**جلسهٔ بعدی:** session-34 — Matrix، Caching و Artifacts

## لینک‌های مرتبط
- `android-kotlin-compose/27-publishing/session-176` — GitHub Actions برای Android

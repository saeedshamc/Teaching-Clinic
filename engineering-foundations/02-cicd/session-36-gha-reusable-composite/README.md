# جلسهٔ ۳۶ — GitHub Actions: Reusable Workflows و Composite Actions

## اهداف یادگیری
- reusable workflows: call workflow از workflow دیگر با `uses`
- composite actions: packaging چند step به یک action
- DRY pipelines: یک تعریف، چند استفاده
- inputs/secrets pass به reusable workflow

## پیش‌نیازها
- session-33، 34، 35

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا reusable؟

بدون reusable:
```yaml
# در ۵ repo همین ۳۰ خط تکرار شده
```

با reusable:
```yaml
jobs:
  ci:
    uses: org/shared-workflows/.github/workflows/ci.yml@main
    with: {node-version: 22}
    secrets: {NPM_TOKEN: ${{ secrets.NPM_TOKEN }}}
```

## مبحث ۲ — reusable workflow

فایل callable (`on: workflow_call`):

```yaml
# .github/workflows/reusable-ci.yml
name: Reusable CI
on:
  workflow_call:
    inputs:
      node-version: {type: string, default: '22'}
    secrets:
      NPM_TOKEN: {required: true}
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
        env: {NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}}
      - run: npm test
```

caller:
```yaml
jobs:
  ci:
    uses: ./.github/workflows/reusable-ci.yml   # یا org/repo/path@ref
    with: {node-version: 22}
    secrets: {NPM_TOKEN: ${{ secrets.NPM_TOKEN }}}
```

نکته‌ها:
- `workflow_call` trigger لازم است
- secrets باید صریح pass شوند (به‌صورت پیش‌فرض inherit نمی‌شوند مگر `secrets: inherit`)
- می‌توانید با `secrets: inherit` همه را بدهید

## مبحث ۳ — composite action

وقتی می‌خواهید چند step را در یک `uses:` بسته‌بندی کنید:

```yaml
# .github/actions/setup-app/action.yml
name: Setup App
runs:
  using: composite
  steps:
    - uses: actions/setup-node@v4
      with: {node-version: 22, cache: npm}
    - run: npm ci
      shell: bash
```

استفاده:
```yaml
- uses: ./.github/actions/setup-app
- run: npm test
```

Composite برای **local** actions عالی است؛ reusable workflow برای **cross-repo**.

## مبحث ۴ — پیاده‌سازی

`src/reusable-ci.yml` — workflow قابل call
`src/caller-ci.yml` — caller
`src/actions/setup-app/action.yml` — composite action
`src/validate_workflow.py` — reuse از session-33

## کد
- هر سه فایل workflow/action بالا
- validator برای syntax check

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| secret در reusable نیست | pass نشده | `secrets:` را در caller تعریف کنید |
| `uses: ./path` کار نمی‌کند | باید checkout شده باشد | checkout first یا از org repo استفاده کنید |
| composite step fail | `shell:` فراموش شده | composite `run` حتماً `shell` می‌خواهد |
| version mismatch | `@main` شکننده | tag/SHA pin کنید |
| recursion | workflow خودش را call کند | names را چک کنید |

## بهترین Practices
- [ ] reusable برای CI مشترک بین repoها
- [ ] composite برای stepهای تکراری داخل یک repo
- [ ] secrets را explicit pass کنید (نه inherit بی‌رویه)
- [ ] actionها را با SHA pin کنید
- [ ] ورودی‌ها را typed تعریف کنید

## جمع‌بندی

دو الگوی DRY را پوشش دادید — reusable workflow برای بین‌repo و composite action برای داخل‌repo.

**جلسهٔ بعدی:** session-37 — Self-Hosted Runners

## لینک‌های مرتبط
- session-33 — workflow basics
- session-49 — pipeline security با self-hosted

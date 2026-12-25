# راه‌حل تمرین‌های جلسهٔ ۳۶

نکته: `caller-ci.yml` job-level `uses:` دارد (نه steps) و `action.yml` اصلاً workflow نیست — validator فقط برای workflow با jobs/steps است.

```yaml
# secrets: inherit
deps:
  uses: ./.github/workflows/reusable-ci.yml
  secrets: inherit
```

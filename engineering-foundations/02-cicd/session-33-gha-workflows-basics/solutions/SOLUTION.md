# راه‌حل تمرین‌های جلسهٔ ۳۳

## آسان
```bash
cd src && python validate_workflow.py ci.yml   # OK
python -m pytest test_validate.py -v           # 4 passed
```

## متوسط
```yaml
on:
  schedule: [{cron: '0 3 * * *'}]
  workflow_dispatch:
    inputs: {dry_run: {type: boolean, default: false}}
jobs: {nightly: {runs-on: ubuntu-latest, steps: [{run: echo ok}]}}
```

## سخت
در validate_workflow.py regex `uses:.*@v\d+` را به steps اضافه کنید تا unpinned actions گرفته شوند.

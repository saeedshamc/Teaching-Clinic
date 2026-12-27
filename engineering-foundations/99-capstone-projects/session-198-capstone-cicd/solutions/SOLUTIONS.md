# راه‌حل تمرین‌ها — جلسهٔ ۱۹۸

## آسان

### ۱. Failure notification

```yaml
- name: Notify on failure
  if: failure()
  uses: slackapi/slack-github-action@v1
  with:
    webhook: ${{ secrets.SLACK_WEBHOOK }}
    payload: '{"text":"Pipeline failed: ${{ github.workflow }} on ${{ github.ref }}"}'
```

### ۲. Matrix strategy

```yaml
strategy:
  matrix:
    python-version: ['3.10', '3.11', '3.12']
steps:
  - uses: actions/setup-python@v5
    with:
      python-version: ${{ matrix.python-version }}
```

### ۳. E2E tests

```yaml
- name: E2E tests
  run: |
    cd frontend
    npm run test:e2e -- --base-url=https://staging.clinic.example.com
```

## متوسط

### ۴. Multi-platform build

```yaml
- uses: docker/setup-qemu-action@v3
- uses: docker/setup-buildx-action@v3
- uses: docker/build-push-action@v5
  with:
    platforms: linux/amd64,linux/arm64
    push: true
```

### ۵. Rollback job

```yaml
rollback:
  needs: deploy-production
  if: failure()
  runs-on: ubuntu-latest
  steps:
    - name: Rollback
      run: |
        ssh deploy@clinic.example.com '
          cd /opt/clinic &&
          docker compose -f docker-compose.prod.yml pull api:previous &&
          ./scripts/deploy.sh rollback
        '
```

### ۶. Concurrency

```yaml
concurrency:
  group: deploy-${{ github.ref }}
  cancel-in-progress: false
```

## سخت

### ۷. Reusable workflow

```yaml
# .github/workflows/security-scan.yml
name: Security Scan
on:
  workflow_call:
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: bandit -r . || true
```

### ۸. Performance budget

```yaml
- name: Check bundle size
  run: |
    cd frontend
    npm run build
    npx bundlesize
```

### ۹. Canary deployment

```yaml
# Deploy 10% to canary
- name: Deploy canary
  run: |
    ssh deploy@clinic.example.com '
      docker compose -f docker-compose.canary.yml up -d --scale api=1
    '
# Monitor for 10 minutes
- name: Monitor canary
  run: sleep 600
# If healthy, scale to 100%
```

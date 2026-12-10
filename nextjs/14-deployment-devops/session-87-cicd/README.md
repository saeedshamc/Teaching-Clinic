# جلسه ۸۷ — CI/CD با GitHub Actions

## اهداف یادگیری
- GitHub Actions workflow برای Next.js بنویسید.
- lint، test و build را در CI اجرا کنید.
- deploy را خودکار کنید.

## پیش‌نیازها
- جلسه ۸۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### workflow فایل
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: "npm" }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
```

### deploy به Vercel
```yaml
- uses: amondnet/vercel-action@v25
  with:
    vercel-token: ${{ secrets.VERCEL_TOKEN }}
    vercel-org-id: ${{ secrets.ORG_ID }}
    vercel-project-id: ${{ secrets.PROJECT_ID }}
```

### deploy به VPS
```yaml
- uses: appleboy/ssh-action@v1
  with:
    host: ${{ secrets.VPS_HOST }}
    username: ${{ secrets.VPS_USER }}
    key: ${{ secrets.VPS_KEY }}
    script: cd /var/www/app && git pull && npm ci && npm run build && pm2 restart app
```

## کد جلسه
`src/` — workflow files.

## جمع‌بندی
CI/CD = automation برای quality و deploy. جلسهٔ بعد Env vars و Monitoring.

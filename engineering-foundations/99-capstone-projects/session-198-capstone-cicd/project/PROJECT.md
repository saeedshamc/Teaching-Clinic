# پروژهٔ جلسهٔ ۱۹۸ — CI/CD Pipeline برای Capstone

## شرح

یک GitHub Actions workflow کامل برای سیستم capstone بسازید:

### الزامات
1. `lint-and-test` job — Python (flake8, pytest) + Node (eslint, jest)
2. `security-scan` job — bandit, npm audit, trivy
3. `build-and-push` job — Docker images برای frontend و api
4. `deploy-staging` job — auto-deploy به staging
5. `deploy-production` job — manual approval، فقط روی main

### خروجی
- `.github/workflows/ci-cd.yml` — کامل و معتبر
- `scripts/deploy.sh` — deployment script
- `scripts/smoke-test.sh` — post-deploy verification

## راهنمایی

- از `cicd.py` generator استفاده کنید
- Secrets را با `${{ secrets.* }}` ارجاع دهید
- Caching را برای npm و pip فعال کنید
- Environment protection rules را مستند کنید

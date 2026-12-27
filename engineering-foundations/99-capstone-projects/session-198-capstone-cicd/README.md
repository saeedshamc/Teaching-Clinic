# جلسهٔ ۱۹۸ — Capstone: CI/CD Pipeline

## اهداف یادگیری
- طراحی pipeline کامل: lint → test → security → build → deploy
- GitHub Actions workflow generation
- Security scanning در pipeline (bandit, npm audit, trivy)
- Environment-based deployment (staging → production)
- Pipeline security validation

## پیش‌نیازها
- جلسه‌های ۱۹۵–۱۹۷ + فاز CI/CD (جلسات ۳۱–۵۰)

## مدت پیشنهادی
۲ ساعت

## تئوری

### Pipeline Architecture

```
push/PR → lint-and-test → security-scan → build-and-push → deploy-staging → deploy-production
                                    ↓              ↓                ↓
                              (parallel)    Docker images    smoke tests
```

### Job Dependencies

- `lint-and-test` — همیشه اجرا می‌شود
- `security-scan` — موازی با lint/test
- `build-and-push` — نیاز به هر دو job قبلی
- `deploy-staging` — بعد از build موفق
- `deploy-production` — فقط روی `main` branch و بعد از staging

### Security in Pipeline

- **Secrets management**: همهٔ secrets از GitHub Secrets خوانده می‌شوند
- **SAST**: bandit برای Python، ESLint برای JS
- **Dependency scanning**: safety برای Python، npm audit برای Node
- **Container scanning**: Trivy برای filesystem
- **SARIF upload**: گزارش‌ها به GitHub Security tab

### Environment Protection

- `staging` — auto-deploy بعد از build
- `production` — manual approval + فقط روی main branch
- SSH deploy با deploy key (نه password)

## walkthrough کد

`cicd.py` شامل:
- `PipelineStep` — step با `uses`/`run`/`with_`
- `PipelineJob` — job با dependencies و environment
- `CICDPipeline` — generate GitHub Actions و GitLab CI YAML
- `CICDBuilder` — ساخت pipeline کامل برای capstone
- `PipelineValidator` — بررسی secrets، caching، security

## «چه چیزی خراب می‌شود»

- Secret در کد → هر کسی که repo را ببیند می‌تواند از آن سوءاستفاده کند
- Deploy بدون health check → نسخهٔ خراب روی production
- بدون caching → pipeline ۲ برابر کندتر
- Migration بعد از deploy → downtime
- PR بدون review → کد خراب وارد main می‌شود

## بهترین Practices و Checklist

- [ ] همهٔ secrets در GitHub Secrets هستند
- [ ] Lint و test قبل از build اجرا می‌شوند
- [ ] Security scan در هر PR اجرا می‌شود
- [ ] Docker images tagged با commit SHA
- [ ] Staging قبل از production deploy می‌شود
- [ ] Production deploy نیاز به manual approval دارد
- [ ] Smoke tests بعد از هر deploy
- [ ] Pipeline failure notification (Slack/email)

## خلاصه

این جلسه pipeline کامل CI/CD را طراحی کرد: ۵ job با dependencies، security scanning، Docker build/push، و environment-based deployment با approval gates.

**جلسهٔ بعدی:** capstone-security-review — بررسی امنیتی سیستم

# جلسهٔ ۱۶۰ — Secrets Management

## اهداف یادگیری
- چرا secrets هرگز در code/repo نمی‌روند
- Secret storage و retrieval امن
- Rotation و expiry
- Environment variables vs secret managers
- Leak detection و scanning
- Audit logging برای secrets

## پیش‌نیازها
- session-138 (crypto)، 152 (JWT secrets)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Secrets Management مهم است

```
❌ Hardcoded: API_KEY = "sk-live-abc123"  → در git history می‌ماند
❌ .env در repo → commit می‌شود
❌ Logs → secrets چاپ می‌شوند
✅ Environment variables / Secret manager (Vault, AWS SM, Doppler)
✅ Rotate به‌صورت routine
✅ Audit every access
```

## مبحث ۲ — Secret Lifecycle

```
Create → Store (encrypted) → Use → Rotate → Revoke → Delete
         ↓
    Audit log (never log values)
```

**Rotation:**
- API keys: هر ۹۰ روز
- DB passwords: هر ۹۰ روز
- JWT secrets: هر ۳۰ روز (یا per-deployment)
- Emergency: immediate revoke + rotate

## مبحث ۳ — Storage Options

| Method | Security | Use Case |
|---|---|---|
| Env vars | Medium | Simple apps, containers |
| `.env` file | Low | Dev only — NEVER commit |
| Secret manager (Vault, AWS SM) | High | Production |
| K8s Secrets | High | Kubernetes |
| CI/CD secrets | High | GitHub Actions, GitLab CI |

## مبحث ۴ — Leak Detection

```python
# Patterns to scan for:
- API keys: sk-*, AKIA*, ghp_*, xox*
- Private keys: -----BEGIN.*PRIVATE KEY-----
- Passwords: password = "..."
- Generic: secret|token|key = "..."
```

**Tools:**
- `git-secrets` — pre-commit hook
- `trufflehog` — scan git history
- `detect-secrets` — Yelp's tool
- GitHub secret scanning — automatic

## مبحث ۵ — کد

`src/secret_vault.py` (نام `secrets.py` نیست چون با stdlib تداخل دارد):
- `SecretStore` — store/get/rotate/delete با audit
- `EnvVarManager` — env var validation + sensitive detection
- `SecretScanner` — regex-based leak detection
- `SecretsManager` — unified interface

`src/test_secrets.py` — ۱۲ تست.

## مبحث ۶ — Best Practices

```
.env.example → template بدون values
.env → gitignored
Secrets → environment variables یا secret manager
Rotation → automated + scheduled
Audit → every access logged
Scanning → CI/CD pipeline + pre-commit
```

## کد
- Secret store + rotation + scanner + env validation — ۱۲ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Secret in git | committed `.env` | `.gitignore` + pre-commit hook |
| Secret in logs | `print(config)` | redact sensitive fields |
| No rotation | static secrets | scheduled rotation |
| Shared secrets | same key everywhere | per-service keys |
| No audit | can't trace access | audit log |

## بهترین Practices
- [ ] `.env.example` بدون values
- [ ] `.env` در `.gitignore`
- [ ] Secret manager برای production
- [ ] Rotate secrets به‌صورت routine
- [ ] Never log secret values
- [ ] Pre-commit secret scanning
- [ ] CI/CD secret scanning
- [ ] Least-privilege access به secrets

## جمع‌بندی

Secrets management کامل را آموختید — از storage تا rotation تا leak detection.

**جلسهٔ بعدی:** session-161 — Supply Chain Security

## لینک‌های مرتبط
- session-138 — crypto failures
- session-152 — JWT secrets
- session-144 — secure SDLC
- session-162 — logging & incident response

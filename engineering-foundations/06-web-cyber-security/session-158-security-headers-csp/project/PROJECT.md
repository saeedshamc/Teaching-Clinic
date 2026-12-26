# پروژه: Security Headers Service

## spec
یک سرویس مدیریت security headers بسازید:
- `CSPConfig` — flexible CSP builder
- `HeaderMiddleware` — inject headers
- `NonceManager` — per-request nonces
- `ViolationReporter` — collect CSP reports
- `HeaderAuditor` — scan و report
- تست برای CSP report-only → enforce transition.

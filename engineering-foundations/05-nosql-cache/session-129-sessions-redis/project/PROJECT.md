# پروژه: Session Manager

## spec
یک session manager بسازید:
- `SessionStore` — CRUD + TTL
- `SessionAuth` — login/logout/refresh
- `SessionIndex` — user→sessions mapping
- `SessionEncryptor` — field-level encryption
- `SessionMetrics` — active sessions, hit rate
- test برای expiry و concurrency.

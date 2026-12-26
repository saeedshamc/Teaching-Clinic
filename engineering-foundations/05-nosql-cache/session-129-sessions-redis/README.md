# جلسهٔ ۱۲۹ — Sessions with Redis

## اهداف یادگیری
- چرا session store جدا از DB
- Hash-based sessions در Redis
- TTL و sliding expiration
- Invalidation و logout-everywhere
- Security: session ID generation

## پیش‌نیازها
- session-123 (TTL)، 124 (caching patterns)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا Redis Sessions؟

| DB Sessions | Redis Sessions |
|---|---|
| Write-heavy → DB load | In-memory → fast |
| Table scan for cleanup | TTL auto-expire |
| Sticky to DB replica | Shared across instances |
| Complex queries hard | Simple key-value |

## مبحث ۲ — Design

```
sess:<random_id> → HASH {user_id, created_at, data}
TTL = session timeout (sliding: refresh on access)
```

**Why hash not string?**
- Update single field (data) without rewriting all
- `HSET` partial update
- `HGETALL` atomic read

## مبحث ۳ — Security

- Session ID: `secrets.token_urlsafe(32)` — 256 bits entropy
- HttpOnly + Secure + SameSite cookies
- Rotate session ID on privilege change (login)
- Absolute timeout در کنار sliding (max session age)

## مبحث ۴ — کد

`src/session_store.py`:

- `create()` — token_urlsafe + hash + TTL
- `get()` — read + sliding expiry refresh
- `update()` — merge data
- `destroy_all_for_user()` — logout everywhere
- `touch()` — extend TTL only

`src/test_sessions.py` — ۷ تست (expiry واقعی با sleep).

## مبحث ۵ — Pitfalls

| Pitfall | Fix |
|---|---|
| Session fixation | rotate ID on login |
| No absolute timeout | max-age check |
| Redis restart = all logout | persistence (AOF) یا DB fallback |
| Scan_iter slow on huge keyspace | user→sessions index set |
| Session data too large | keep < 4KB، heavy data در DB |

## کد
- Store + tests — پاس (۷)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| All users logged out | Redis restart no persistence | AOF یا graceful failover |
| Session lost | eviction policy allkeys | dedicated instance/noeviction |
| Slow lookups | SCAN over millions keys | session index by user |
| Data inconsistency | session says admin, DB says user | short TTL + re-verify |

## بهترین Practices
- [ ] secrets.token_urlsafe برای IDs
- [ ] sliding + absolute timeout
- [ ] rotate on privilege change
- [ ] encrypt sensitive session data
- [ ] user→session index برای bulk ops
- [ ] AOF persistence برای Redis sessions
- [ ] fallback DB store برای Redis outage

## جمع‌بندی

Session store با Redis را پیاده کردید.

**جلسهٔ بعدی:** session-130 — Redis Persistence (RDB/AOF)

## لینک‌های مرتبط
- session-123 — TTL
- session-124 — cache-aside
- session-129 — JWT vs sessions
- session-135 — authentication security

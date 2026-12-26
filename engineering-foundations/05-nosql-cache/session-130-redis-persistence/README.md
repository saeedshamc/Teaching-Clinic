# جلسهٔ ۱۳۰ — Redis Persistence (RDB/AOF)

## اهداف یادگیری
- RDB snapshots vs AOF logs
- Durability vs performance trade-off
- Mixed mode (AOF + RDB)
- appendfsync policies
- Recovery procedures
- Config validation

## پیش‌نیازها
- session-122 (data types)، 123 (TTL)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — دو روش Persistence

| | RDB | AOF |
|---|---|---|
| **Method** | Periodic binary snapshot | Append-only log of writes |
| **File** | `dump.rdb` | `appendonly.aof` |
| **Speed** | Fast write (async fork) | Slower (every write logged) |
| **Recovery** | Fast (load snapshot) | Slow (replay all writes) |
| **Data loss** | Up to last snapshot | Up to last fsync |
| **File size** | Compact | Grows (rewrite needed) |

## مبحث ۲ — RDB

```conf
save 900 1      # snapshot if ≥1 change in 900s
save 300 10     # or ≥10 changes in 300s
save 60 10000   # or ≥10000 changes in 60s
dir /var/lib/redis
dbfilename dump.rdb
```

**Pros:** compact file, fast recovery, fast writes (async)
**Cons:** data loss window (between snapshots), fork blocks on huge datasets

## مبحث ۳ — AOF

```conf
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec    # everysec | always | no
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb
```

**appendfsync:**
- `always` — fsync every write (safest, slowest)
- `everysec` — fsync every second (recommended balance)
- `no` — OS decides (fastest, most data loss)

## مبحث ۴ — کد

`src/persistence_lab.py`:
- `validate_redis_config()` — check save/appendonly/fsync
- `PersistenceSimulator` — simulate crash + recovery for RDB/AOF/mixed
- Config examples: RDB, AOF, MIXED

`src/test_persistence.py` — ۷ تست.

## مبحث ۵ — Recovery

```
RDB only:      load dump.rdb → lose writes since last snapshot
AOF only:      replay appendonly.aof → all writes
AOF+RDB mixed: load RDB → replay AOF since snapshot (best)
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| AOF grows forever | auto-rewrite when 100% growth |
| RDB fork blocks writes | use `rdb-save-incremental-fsync yes` |
| appendfsync no = data loss | use everysec minimum |
| Both disabled = no persistence | enable at least one |
| Wrong dir permissions | ensure redis user can write |

## کد
- Config validator + simulator + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Empty DB after restart | no persistence enabled | enable save or appendonly |
| Slow startup | huge AOF replay | AOF rewrite or RDB snapshot |
| Write failures | disk full | monitor disk, rotate logs |
| Corrupted AOF | crash during write | Redis checks AOF integrity on load |

## بهترین Practices
- [ ] AOF everysec + RDB snapshots (mixed mode)
- [ ] Monitor AOF size — rewrite when > 2× base
- [ ] Test recovery procedure regularly
- [ ] Backup RDB/AOF files offsite
- [ ] `appendfsync everysec` minimum
- [ ] Disk space monitoring (AOF can grow fast)

## جمع‌بندی

Persistence mechanisms را آموختید.

**جلسهٔ بعدی:** session-131 — Replication & Clustering

## لینک‌های مرتبط
- session-122 — Redis data types
- session-132 — eviction policies
- session-121 — MongoDB backups
- session-133 — integration Django/Next.js

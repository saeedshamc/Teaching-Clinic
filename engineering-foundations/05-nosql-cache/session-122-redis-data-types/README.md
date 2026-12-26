# جلسهٔ ۱۲۲ — Redis Data Types

## اهداف یادگیری
- ۶ data types اصلی Redis
- Strings, Hashes, Lists, Sets, Sorted Sets, Streams
- Commands برای هر type
- Use case برای هر type
- fakeredis برای testing

## پیش‌نیازها
- session-121 (MongoDB performance — پایان MongoDB)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — Redis Overview

**In-memory data structure store** — نه فقط cache، یک database.

```
Speed: ~100K ops/sec (single thread, event loop)
Data: RAM (with optional persistence)
Types: strings, hashes, lists, sets, sorted sets, streams, hyperloglog
```

## مبحث ۲ — Data Types

| Type | Structure | Use case | Commands |
|---|---|---|---|
| **String** | key → value | cache, counters, sessions | `SET`, `GET`, `INCR`, `APPEND` |
| **Hash** | key → {field: value} | user profiles, objects | `HSET`, `HGETALL`, `HINCRBY` |
| **List** | key → [items] | queues, feeds | `LPUSH`, `RPOP`, `LRANGE` |
| **Set** | key → {unique items} | tags, memberships | `SADD`, `SINTER`, `SUNION` |
| **Sorted Set** | key → {member: score} | leaderboards, priority queues | `ZADD`, `ZRANGE`, `ZRANK` |
| **Stream** | append-only log | event sourcing, queues | `XADD`, `XREAD`, `XACK` |
| **HyperLogLog** | probabilistic | unique count approx | `PFADD`, `PFCOUNT` |

## مبحث ۳ — کد

`src/data_types.py` — demo برای هر type با fakeredis:
- `string_demo()` — SET/GET/INCR/APPEND/TTL
- `hash_demo()` — HSET/HGETALL/HINCRBY
- `list_demo()` — LPUSH/RPUSH/LPOP/RPOP/LTRIM
- `set_demo()` — SADD/SINTER/SUNION/SDIFF
- `zset_demo()` — ZADD/ZINCRBY/ZREVRANGE/ZRANK
- `hyperloglog_demo()` — PFADD/PFCOUNT
- `stream_demo()` — XADD/XLEN

`src/test_data_types.py` — ۷ تست.

## مبحث ۴ — Choosing the Right Type

```
User profile → Hash (user:1 → {name, age, city})
Session → String with TTL (session:abc → token)
Task queue → List (LPUSH + BRPOP)
Tags → Set (SADD + SINTER for common tags)
Leaderboard → Sorted Set (ZADD score=points)
Event log → Stream (XADD)
Unique visitors → HyperLogLog (PFCOUNT)
```

## کد
- All data types + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Key naming chaos | no convention | `entity:id:field` pattern |
| Memory waste | no TTL | EXPIRE on all keys |
| Wrong type | hash vs json | understand tradeoffs |
| Blocking ops | LRANGE on huge list | pagination + LRANGE limits |

## بهترین Practices
- [ ] key naming: `object:id:attribute`
- [ ] TTL برای temporary data
- [ ] hashes برای objects نه JSON strings
- [ ] sorted sets برای ranked data
- [ ] streams برای event logs
- [ ] monitor memory usage (`INFO memory`)
- [ ] pipelining برای bulk operations

## جمع‌بندی

Redis data types را یاد گرفتید.

**جلسهٔ بعدی:** session-123 — Redis TTL & Expiration

## لینک‌های مرتبط
- session-123 — TTL
- session-124 — caching patterns
- session-127 — rate limiting با Redis
- Redis docs: data types

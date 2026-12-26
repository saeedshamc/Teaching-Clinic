# جلسهٔ ۱۳۱ — Replication & Clustering

## اهداف یادگیری
- Master-replica replication
- Async vs sync replication
- Read scaling با replicas
- Failover و promotion
- Redis Cluster basics (slots, hashtags)
- When to use cluster vs sentinel

## پیش‌نیازها
- session-130 (persistence)، 124 (caching)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Replication؟

| Benefit | How |
|---|---|
| Read scaling | replicas serve reads |
| High availability | replica promotes on master fail |
| Backup | replica as hot backup |
| Latency | replicas closer to users |

## مبحث ۲ — Master-Replica

```
Master: writes + propagates to replicas (async)
Replica: read-only by default (replica-read-only yes)
```

**Replication modes:**
- Async (default): fast, may lose recent writes on failover
- Semi-sync: wait for ≥1 replica ACK (safer, slower)
- Sync: wait for all replicas (safest, slowest)

## مبحث ۳ — Failover

```
Manual: REPLICAOF NO ONE → promote replica
Sentinel: auto-failover with quorum
Cluster: built-in failover via gossip protocol
```

## مبحث ۴ — Redis Cluster

```
16384 hash slots → distributed across master nodes
Each master has replicas for failover
Client routes by slot → MOVED redirects
```

**Hashtags:** `{user1}:profile` و `{user1}:orders` → same slot → multi-key ops work

## مبحث ۵ — کد

`src/replication_lab.py`:
- `SimulatedRedisNode` — master/replica with propagation
- `ReplicationTopology` — add nodes, failover
- `cluster_slot()` — hashtag-based slot calculation
- `cluster_key_tag()` — extract {tag} from key
- `keys_same_slot()` — multi-key op check

`src/test_replication.py` — ۵ تست.

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Replication lag | monitor `master_repl_offset` vs replica |
| Split brain | Sentinel quorum یا Cluster consensus |
| Hot keys on one slot | hashtags + key distribution review |
| Multi-key ops fail | ensure same slot via hashtags |
| Replica promotion data loss | wait for replication catch-up |

## کد
- Topology + failover + slot calc + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Reads stale | replica lag | read from master for critical reads |
| Write fails after failover | old master still accepting | fence old master (REPLICAOF) |
| Cluster resharding | MOVED storms | use redis-cluster client lib |
| Memory uneven | hot slots | reshard manually |

## بهترین Practices
- [ ] Minimum 3 sentinels یا 3 masters + 3 replicas
- [ ] Monitor replication lag (alert > 1s)
- [ ] Use hashtags for multi-key operations
- [ ] Test failover procedure
- [ ] Client-side: retry on MOVED/ASK
- [ ] Read replicas for scaling, master for writes

## جمع‌بندی

Replication و clustering را آموختید.

**جلسهٔ بعدی:** session-132 — Eviction & Memory Management

## لینک‌های مرتبط
- session-130 — persistence
- session-128 — distributed locks (Redlock)
- session-133 — integration
- session-121 — MongoDB replica sets

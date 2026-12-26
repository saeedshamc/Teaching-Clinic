# جلسهٔ ۱۲۶ — Redis Pub/Sub & Streams

## اهداف یادگیری
- Pub/Sub messaging pattern
- Streams vs Pub/Sub comparison
- Consumer groups برای parallel processing
- Event sourcing concepts
- Message acknowledgment
- When to use which

## پیش‌نیازها
- session-125 (cache invalidation — event-driven)، 122 (data types)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Pub/Sub vs Streams

| Feature | Pub/Sub | Streams |
|---|---|---|
| Persistence | ❌ fire-and-forget | ✅ append-only log |
| Consumer groups | ❌ | ✅ parallel processing |
| Replay | ❌ | ✅ read from any point |
| Acknowledgment | ❌ | ✅ XACK |
| Use case | notifications, alerts | event sourcing, queues |

## مبحث ۲ — Pub/Sub

```python
# Publisher
r.publish("alerts", json.dumps({"level": "warning", "msg": "disk full"}))

# Subscriber
pubsub = r.pubsub()
pubsub.subscribe("alerts")
for message in pubsub.listen():
    print(message["data"])
```

**Limitation:** اگر subscriber offline باشد → message از دست می‌رود.

## مبحث ۳ — Streams

```python
# Producer
r.xadd("events", {"type": "user.login", "user": "u1"})

# Consumer group
r.xgroup_create("events", "workers", id="0", mkstream=True)
r.xreadgroup("workers", "worker1", {"events": ">"})
r.xack("events", "workers", entry_id)
```

## مبحث ۴ — کد

`src/pubsub.py`:

- `PubSubBroker` — subscribe/publish با callbacks
- `StreamProcessor` — publish_event, read_events, consumer groups, ack

`src/test_pubsub.py` — ۵ تست.

## مبحث ۵ — Consumer Groups

```
Stream: events
Group: workers
├── worker1 → reads events 1,3,5
├── worker2 → reads events 2,4,6
└── worker3 → reads events 7,8,9
```

هر event فقط یک consumer می‌خواند — load balancing.

## کد
- Pub/Sub + Streams + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Lost messages | pub/sub fire-and-forget | streams برای reliability |
| Duplicate processing | no acknowledgment | XACK + idempotent handlers |
| Consumer lag | slow consumers | scale consumers + monitor lag |
| Memory growth | no stream trimming | XTRIM maxlen |

## بهترین Practices
- [ ] Pub/Sub برای ephemeral notifications
- [ ] Streams برای event sourcing/queues
- [ ] consumer groups برای parallelism
- [ ] XACK بعد از processing
- [ ] XTRIM برای bounded streams
- [ ] monitor consumer lag
- [ ] idempotent event handlers

## جمع‌بندی

Pub/Sub و Streams را پیاده کردید.

**جلسهٔ بعدی:** session-127 — Rate Limiting with Redis

## لینک‌های مرتبط
- session-123 — TTL (rate limiting مقدمه‌ای)
- session-107 — rate limiting algorithms
- session-127 — Redis rate limiting
- session-128 — distributed locks

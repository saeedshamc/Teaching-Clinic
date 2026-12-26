# جلسهٔ ۱۲۰ — MongoDB Transactions & Replica Sets

## اهداف یادگیری
- Multi-document transactions
- ACID در MongoDB
- Replica set topology
- Write concern و read preference
- Failover concepts

## پیش‌نیازها
- session-116 تا 119 (MongoDB series)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Transactions

**قبل از MongoDB 4.0:** single-document transactions فقط.

**بعد از 4.0:** multi-document ACID transactions:

```python
with client.start_session() as session:
    with session.start_transaction():
        accounts.update_one({"_id": "a1"}, {"$inc": {"balance": -100}}, session=session)
        accounts.update_one({"_id": "a2"}, {"$inc": {"balance": 100}}, session=session)
        # commit خودکار در پایان with
        # یا session.abort_transaction() برای rollback
```

**Limitation:** transactions روی **replica set** کار می‌کنند نه standalone.

## مبحث ۲ — کد

`src/transactions.py`:

- `Transaction` — snapshot isolation simulation (mongomock sessions پشتیبانی نمی‌کند — شبیه‌سازی برای یادگیری)
- `TransactionManager.transfer_funds()` — atomic debit+credit+record
- `ReplicaSetTopology` — primary/secondary/arbiter، failover election
- `write_concern()`, `read_preference()`

`src/test_transactions.py` — ۵ تست.

**⚠️ Verify note:** mongomock از sessions پشتیبانی نمی‌کند — transaction semantics با snapshot+rollback شبیه‌سازی شد. در production از `client.start_session()` + `with_transaction()` استفاده کنید.

## مبحث ۳ — Replica Sets

```
        Primary (read+write)
       /        |        \
   Secondary  Secondary  Arbiter
   (read)     (read)     (vote only)
```

- **Primary:** همهٔ writes
- **Secondary:** replication + reads (read preference)
- **Arbiter:** فقط vote برای election — بدون data

## مبحث ۴ — Write Concern & Read Preference

| Option | Meaning |
|---|---|
| `w: 1` | primary only acknowledges |
| `w: "majority"` | most nodes acknowledge (durable) |
| `j: true` | journaled to disk |
| `readPreference: primary` | strong consistency |
| `readPreference: secondary` | eventual consistency, less load |
| `readPreference: nearest` | lowest latency |

## کد
- Transaction simulation + replica set + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Transaction on standalone | no replica set | deploy replica set |
| Partial writes | no transaction | multi-doc transaction |
| Stale reads | secondary read preference | primaryPreferred |
| Split brain | network partition | majority write concern |
| Long transactions | timeout | keep transactions short |

## بهترین Practices
- [ ] replica set برای production (هرگز standalone)
- [ ] transactions فقط وقتی لازم (performance cost)
- [ ] `w: "majority"` برای critical writes
- [ ] read preference متناسب با consistency نیاز
- [ ] transaction size limit (16MB total)
- [ ] avoid transactions در loops

## جمع‌بندی

Transactions و replica sets را یاد گرفتید.

**جلسهٔ بعدی:** session-121 — MongoDB Performance & Backups

## لینک‌های مرتبط
- session-120 — MongoDB transactions docs
- session-121 — performance
- session-130 — Redis persistence (similar concepts)

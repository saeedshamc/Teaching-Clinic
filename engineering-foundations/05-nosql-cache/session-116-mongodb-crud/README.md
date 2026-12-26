# جلسهٔ ۱۱۶ — MongoDB CRUD

## اهداف یادگیری
- MongoDB document model
- BSON documents و _id
- CRUD operations
- Embedding vs Referencing
- mongomock برای local testing
- pymongo API

## پیش‌نیازها
- session-115 (SQL vs NoSQL)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Document Model

```javascript
// MongoDB document = JSON-like object
{
  "_id": ObjectId("..."),
  "name": "Ali",
  "age": 30,
  "email": "ali@test.com",
  "appointments": [                    // embedded array
    {"doctor": "Dr. Smith", "date": "..."}
  ]
}
```

**Collections** ≈ SQL tables، **Documents** ≈ rows ولی schema- flexible.

## مبحث ۲ — CRUD Operations

```python
# Create
db.patients.insert_one({...})

# Read
db.patients.find_one({"_id": id})
db.patients.find({"status": "active"}).limit(20).skip(0)

# Update
db.patients.update_one({"_id": id}, {"$set": {...}})
db.patients.update_one({"_id": id}, {"$push": {"appointments": {...}}})

# Delete
db.patients.delete_one({"_id": id})
```

## مبحث ۳ — Update Operators

| Operator | Use |
|---|---|
| `$set` | set field value |
| `$unset` | remove field |
| `$push` | append to array |
| `$pull` | remove from array |
| `$inc` | increment number |
| `$addToSet` | add if not exists |

## مبحث ۴ — Embedding vs Referencing

| Pattern | When | Example |
|---|---|---|
| **Embed** | data read together, bounded size | patient.appointments (few) |
| **Reference** | many-to-many, large child docs | patient.orders → separate collection |

## مبحث ۵ — کد

`src/crud.py` — MongoDB CRUD با mongomock (same API as pymongo):
- `create_patient`, `find_patient`, `find_by_email`
- `list_patients` با filter/limit/skip
- `update_patient` با `$set`
- `add_appointment` با `$push` (embedding)

`src/test_crud.py` — ۶ تست — همه پاس.

## مبحث ۶ — mongomock vs Real MongoDB

```python
# mongomock — in-memory, same pymongo API
client = mongomock.MongoClient()
db = client.clinic

# Real MongoDB
client = MongoClient("mongodb://localhost:27017")
db = client.clinic
```

**Note:** mongomock برای unit tests عالی است — بدون Docker.

## کد
- CRUD + embedding + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Unbounded arrays | embedding too much | reference pattern |
| No indexes | slow queries | session-118 |
| Schema drift | flexible schema abuse | validation در app layer |
| _id type mismatch | string vs ObjectId | consistent types |

## بهترین Practices
- [ ] mongomock برای unit tests
- [ ] embedding برای read-together data
- [ ] reference برای many-to-many
- [ ] indexes برای frequent queries
- [ ] `$set` نه full document replace
- [ ] ObjectId برای _id (auto-generated)

## جمع‌بندی

MongoDB CRUD را با mongomock پیاده کردید.

**جلسهٔ بعدی:** session-117 — MongoDB Schema Design

## لینک‌های مرتبط
- session-115 — SQL vs NoSQL
- session-117 — schema design
- session-118 — indexes
- session-133 — Django integration

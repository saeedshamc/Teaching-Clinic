# جلسه ۵۲ — REST و حالت Offline

## اهداف یادگیری
- REST API patterns
- offline-first architecture
- local cache با sync
- conflict resolution
- background sync
- service worker (در renderer)

## پیش‌نیازها
- جلسه ۵۱: Local Server

## مدت زمان پیشنهادی
۵۵ دقیقه

## Offline-First Pattern

```
User Action → Local DB (IndexedDB/SQLite) → UI Update
                    ↓
              Background Sync → Server API
                    ↓
              Conflict Resolution → Update Local
```

## Sync Manager

```js
class SyncManager {
  constructor(db, api) {
    this.db = db;
    this.api = api;
    this.pending = new Set();
  }

  async add(item) {
    // ۱. ذخیره در local
    const local = await this.db.add({ ...item, _sync: "pending" });
    // ۲. queue برای sync
    this.pending.add(local.id);
    // ۳. تلاش برای sync
    this.sync();
    return local;
  }

  async sync() {
    for (const id of this.pending) {
      const item = await this.db.get(id);
      try {
        await this.api.push(item);
        await this.db.update(id, { _sync: "synced" });
        this.pending.delete(id);
      } catch (e) {
        // offline → retry later
      }
    }
  }
}
```

## Conflict Resolution

| Strategy | توضیح |
|---|---|
| Last-write-wins | آخرین تغییر برنده |
| Server-wins | server همیشه priority |
| Client-wins | local همیشه priority |
| Merge | field-level merge |

## کد جلسه
`src/` — offline-first notes app

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- sync بدون conflict resolution → data loss
- pending queue بدون limit → memory leak
- فراموش کردن retry logic

## جمع‌بندی
- offline-first = local first, sync later
- pending queue برای unsynced changes
- conflict resolution strategy
- جلسه بعد: مرور Networking + Capstone

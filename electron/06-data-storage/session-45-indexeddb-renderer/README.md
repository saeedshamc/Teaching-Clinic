# جلسه ۴۵ — IndexedDB در Renderer

## اهداف یادگیری
- IndexedDB API در renderer
- promise wrapper برای IndexedDB
- object stores و indexes
- CRUD با transactions
- cursors برای iteration
- مقایسه با localStorage و electron-store

## پیش‌نیازها
- جلسه ۴۴: SQLite

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا IndexedDB؟

- دادهٔ بزرگ‌تر از localStorage (۵۰MB+)
- structured data (objects, arrays)
- indexes برای query سریع
- transactions
- asynchronous

## Promise Wrapper

```js
function openDB(name, version) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(name, version);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("notes")) {
        const store = db.createObjectStore("notes", { keyPath: "id", autoIncrement: true });
        store.createIndex("byDate", "date", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
```

## CRUD

```js
async function addNote(db, note) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("notes", "readwrite");
    const store = tx.objectStore("notes");
    const req = store.add(note);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getAllNotes(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("notes", "readonly");
    const store = tx.objectStore("notes");
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
```

## کد جلسه
`src/` — notes app با IndexedDB

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- IndexedDB callback-based → باید Promise wrapper بنویسید
- transaction commit قبل از request complete
- index روی field که وجود ندارد

## جمع‌بندی
- IndexedDB = client-side database
- Promise wrapper برای async
- object stores + indexes
- جلسه بعد: فایل و safeStorage

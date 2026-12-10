# جلسه ۹۸ — Capstone: اپ یادداشت (Notes App)

## اهداف یادگیری
- ترکیب همهٔ مفاهیم آموخته‌شده در یک اپ واقعی
- CRUD با persistence
- Search و organization
- Dark mode و RTL
- Auto-save و backup

## پیش‌نیازها
- همهٔ جلسات قبلی (مخصوصاً storage، IPC، UI)

## مدت زمان پیشنهادی
۹۰ دقیقه

## مشخصات اپ

یک اپ یادداشت کامل با:
- ✅ ایجاد، ویرایش، حذف یادداشت
- ✅ جستجو در یادداشت‌ها
- ✅ دسته‌بندی (folders/tags)
- ✅ Auto-save با debounce
- ✅ Dark/Light mode
- ✅ RTL support (فارسی)
- ✅ Export به Markdown/JSON
- ✅ Encryption برای sensitive notes (safeStorage)

## معماری

```
main/
├── index.js          # app lifecycle + IPC
├── services/
│   ├── notes.js      # CRUD operations
│   ├── search.js     # search engine
│   └── crypto.js     # safeStorage encryption
preload/
└── index.js          # contextBridge API
renderer/
├── index.html        # UI
├── app.js            # renderer logic
└── style.css         # styling
```

## Storage Strategy

- **electron-store**: settings + metadata
- **JSON files**: notes content (per-note files)
- **safeStorage**: encrypted notes
- **IndexedDB**: draft/autosave (renderer)

## کد جلسه
`src/` — اپ کامل با همهٔ features.

## نکات
- Debounce auto-save (۵۰۰ms)
- Search در title + content + tags
- Keyboard shortcuts (Ctrl+N, Ctrl+S, Ctrl+F)
- Export/import JSON
- Backup به cloud (future)

## جمع‌بندی
- این capstone تمام مفاهیم فازهای ۱-۸ را جمع می‌کند
- جلسه بعد: System Tool capstone

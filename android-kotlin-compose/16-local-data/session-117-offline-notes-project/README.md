# جلسه ۱۱۷ — پروژه یادداشت آفلاین

## اهداف یادگیری

- ترکیب Room، Flow، StateFlow و Compose در یک اپ کامل.
- CRUD operations با Room.
- Search و filter با SQL queries.
- Reactive UI با Flow.
- State management با StateFlow.

## پیش‌نیازها

- جلسات ۱۱۱–۱۱۶ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## پروژه — Offline Notes App

یک اپ یادداشت بسازید که:

1. Notes را در Room ذخیره کند (کاملاً offline).
2. امکان add, edit, delete داشته باشد.
3. Search در notes پشتیبانی کند.
4. Favorites را جداگانه نمایش دهد.
5. UI را با Flow و StateFlow reactive کند.

### معماری

```
UI (Compose)
    ↓
NotesViewModel (StateFlow)
    ↓
NoteRepository
    ↓
NoteDao (Room)
    ↓
NotesDatabase
```

### Deliverables

- `NoteEntity` با title, content, isFavorite, timestamps
- `NoteDao` با CRUD، search، favorites
- `NoteRepository` با Flow
- `NotesViewModel` با StateFlow
- `NotesScreen` با LazyColumn، search، add form
- `NoteCard` با favorite و delete buttons

### ارزیابی

- آیا اپ بدون internet کار می‌کند؟
- آیا search کار می‌کند؟
- آیا favorites جداگانه نمایش داده می‌شوند؟
- آیا UI reactive است؟

---

## جمع‌بندی

این پروژه تمام مفاهیم ماژول local-data را ترکیب می‌کند. شما یک اپ کامل offline-first با Room، Flow و StateFlow ساختید.

**جلسهٔ بعد:** `17-background-work/session-118-workmanager-basics/` — WorkManager

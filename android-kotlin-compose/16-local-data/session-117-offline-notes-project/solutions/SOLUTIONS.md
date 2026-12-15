# راه‌حل تمرین‌های جلسه ۱۱۷

این پروژه ترکیب Room، Flow، StateFlow و Compose است. راه‌حل کامل در `src/MainActivity.kt` موجود است.

## نکات کلیدی

- `NoteEntity` با `isFavorite` و timestamps
- `NoteDao` با `searchNotes` و `getFavoriteNotes`
- `NoteRepository` با Flow برای reactive UI
- `NotesViewModel` با StateFlow
- UI با search, add, delete, favorite

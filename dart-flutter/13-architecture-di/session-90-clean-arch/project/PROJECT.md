# پروژهٔ جلسه ۹۰ — Notes App با Clean Architecture

## صورت پروژه
یک notes app با Clean Architecture بسازید:
- `domain/` — Note entity, NoteRepository interface, use cases
- `data/` — NoteRepositoryImpl, MockNoteDataSource
- `presentation/` — NoteListPage, NoteDetailPage, NoteViewModel
- `AddNotePage` — form برای new note
- `SearchNotes` — search functionality
- `NoteCategories` — categorize notes

نمونه:
```
domain/
  entities/note.dart
  repositories/note_repository.dart
  usecases/get_notes.dart

data/
  repositories/note_repository_impl.dart
  datasources/mock_note_data_source.dart

presentation/
  pages/note_list_page.dart
  viewmodels/note_viewmodel.dart
```

## پاسخ
`solution/` — ساختار کامل در lib/

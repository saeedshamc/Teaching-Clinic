# پاسخ تمرین‌های جلسه ۹۲

## آسان
```dart
abstract class NoteRepository {
  Future<List<Note>> getNotes();
  Future<Note> getNote(String id);
  Future<void> createNote(Note note);
}

class NoteDto {
  factory NoteDto.fromJson(Map<String, dynamic> json) => ...;
  Note toEntity() => Note(id: id, title: title, ...);
}
```

## متوسط
```dart
class NoteRepositoryImpl implements NoteRepository {
  final RemoteNoteDataSource remote;
  final LocalNoteDataSource local;

  Future<List<Note>> getNotes() async {
    try {
      final remoteNotes = await remote.getNotes();
      await local.cacheNotes(remoteNotes);
      return remoteNotes.map((dto) => dto.toEntity()).toList();
    } catch (e) {
      final cached = await local.getCachedNotes();
      return cached.map((dto) => dto.toEntity()).toList();
    }
  }
}
```

## سخت
```dart
// Sync strategy
class SyncRepository implements NoteRepository {
  Future<void> sync() async {
    final localChanges = await local.getUnsynced();
    for (var change in localChanges) {
      await remote.push(change);
    }
    final remoteNotes = await remote.getNotes();
    await local.cacheNotes(remoteNotes);
  }
}

// Testing
class MockRemoteDataSource extends RemoteNoteDataSource { ... }
class MockLocalDataSource extends LocalNoteDataSource { ... }
final repo = NoteRepositoryImpl(MockRemote(), MockLocal());
```

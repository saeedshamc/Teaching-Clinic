# پاسخ تمرین‌های جلسه ۵۳

## آسان
```bash
flutter run
# روی FAB بزنید → AddNotePage باز می‌شود → title/content → check
```

## متوسط
```dart
// sort
_notes.sort((a, b) => b.createdAt.compareTo(a.createdAt));

// validation
if (title.isEmpty || title.length > 50) {
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text('Invalid title')),
  );
  return;
}
```

## سخت
```dart
// search
final _searchController = TextEditingController();
final filtered = _notes.where((n) =>
  n.title.toLowerCase().contains(_searchController.text.toLowerCase())
).toList();

// detail page
Navigator.push(context, MaterialPageRoute(
  builder: (_) => NoteDetailPage(note: note),
));
```

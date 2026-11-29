# پاسخ تمرین‌های جلسه ۱۱۴

## آسان

### ۱. Edit note
```dart
await _db.collection('notes').doc(note.id).update({
  'title': newTitle,
});
```

### ۲. Sort toggle
```dart
bool _ascending = false;
// در query:
.orderBy('createdAt', descending: !_ascending)
// دکمه:
IconButton(
  icon: Icon(_ascending ? Icons.arrow_upward : Icons.arrow_downward),
  onPressed: () => setState(() => _ascending = !_ascending),
)
```

## متوسط

### ۳. Subcollection comments
```dart
// ساخت:
await _db.collection('notes').doc(noteId)
    .collection('comments').add({'text': '...', 'userId': uid});

// خواندن:
final snap = await _db.collection('notes').doc(noteId)
    .collection('comments').get();
```

### ۴. Transaction counter
```dart
await _db.runTransaction((txn) async {
  final ref = _db.collection('counters').doc('likes');
  final doc = await txn.get(ref);
  final count = doc.exists ? (doc.data()?['count'] ?? 0) : 0;
  txn.set(ref, {'count': count + 1}, SetOptions(merge: true));
});
```
یا ساده‌تر: `FieldValue.increment(1)`

## سخت

### ۵. Security rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow read, write: if request.auth != null
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null
        && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### ۶. FieldValue
```dart
await _db.collection('notes').doc(id).update({
  'likes': FieldValue.increment(1),
  'tags': FieldValue.arrayUnion(['new-tag']),
});
```

# پاسخ تمرین‌های جلسه ۷۰

## آسان
```dart
// Add
Navigator.push(context, MaterialPageRoute(builder: (_) => ContactFormPage()));

// Edit
Navigator.push(context, MaterialPageRoute(builder: (_) => ContactFormPage(contact: contact)));

// Delete
Dismissible(
  onDismissed: (_) => onDelete(index),
  child: ContactTile(...),
)
```

## متوسط
```dart
// Search
onChanged: (v) => setState(() => _search = v),
final filtered = contacts.where((c) => c.name.toLowerCase().contains(_search.toLowerCase())).toList();

// Detail
Navigator.push(context, MaterialPageRoute(builder: (_) => ContactDetailPage(contact: contact)));
```

## سخت
```dart
// CSV import
final file = await FilePicker.platform.pickFiles();
final lines = await file.readAsLines();
for (var line in lines) {
  final parts = line.split(',');
  contacts.add(Contact(name: parts[0], email: parts[1], ...));
}

// Dynamic categories
List<String> categories = ['Work', 'Family', 'Friends', 'Other'];
// add/remove dynamically
```

# پاسخ تمرین‌های جلسه ۶۹

## آسان
```dart
Dismissible(
  key: Key(item.id),
  direction: DismissDirection.endToStart,
  background: Container(color: Colors.red, child: Icon(Icons.delete)),
  confirmDismiss: (direction) async => await showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      title: Text('Delete?'),
      actions: [TextButton(onPressed: () => Navigator.pop(context, false), child: Text('Cancel')),
                FilledButton(onPressed: () => Navigator.pop(context, true), child: Text('Delete'))],
    ),
  ),
  onDismissed: (_) => setState(() => items.remove(item)),
  child: ListTile(title: Text(item.title)),
)

ReorderableListView(
  onReorder: (oldIndex, newIndex) {
    setState(() {
      if (newIndex > oldIndex) newIndex--;
      final item = items.removeAt(oldIndex);
      items.insert(newIndex, item);
    });
  },
  children: items.map((i) => ListTile(key: Key(i.id), title: Text(i.title))).toList(),
)
```

## متوسط
```dart
Dismissible(
  background: Container(color: Colors.blue, child: Icon(Icons.archive)),
  secondaryBackground: Container(color: Colors.red, child: Icon(Icons.delete)),
  onDismissed: (direction) {
    if (direction == DismissDirection.startToEnd) archive(item);
    else delete(item);
  },
  child: ...,
)

ExpansionTile(
  title: Text('Section'),
  children: items.map((i) => ListTile(title: Text(i.title))).toList(),
)
```

## سخت
```dart
// Slidable — custom
class Slidable extends StatefulWidget { ... }

// Sticky headers
CustomScrollView(
  slivers: [
    SliverPersistentHeader(
      delegate: _HeaderDelegate('Section A'),
      pinned: true,
    ),
    SliverList(delegate: SliverChildBuilderDelegate(...)),
  ],
)
```

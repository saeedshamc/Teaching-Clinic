# جلسه ۶۹ — Dismissible و Lists

## اهداف یادگیری
- Dismissible widget
- Swipe to delete/archive
- Confirm dismiss dialog
- ReorderableListView
- Slidable actions (custom)
- ListView با dynamic data
- ExpansionTile و collapsible

## پیش‌نیازها
- جلسه‌های ۴۸–۶۸

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Dismissible — swipe to dismiss
```dart
Dismissible(
  key: Key(item.id),
  direction: DismissDirection.endToStart,
  background: Container(color: Colors.red, child: Icon(Icons.delete)),
  secondaryBackground: Container(color: Colors.blue, child: Icon(Icons.archive)),
  confirmDismiss: (direction) async => await showDialog(...),
  onDismissed: (direction) => setState(() => items.remove(item)),
  child: ListTile(...),
)
```

### ReorderableListView — drag to reorder
```dart
ReorderableListView(
  onReorder: (oldIndex, newIndex) {
    setState(() {
      if (newIndex > oldIndex) newIndex--;
      final item = items.removeAt(oldIndex);
      items.insert(newIndex, item);
    });
  },
  children: items.map((item) => ListTile(key: Key(item.id), ...)).toList(),
)
```

## کد مهم

`lib/main.dart` — لیست با dismiss و reorder.

## خطاهای رایج
- `Dismissible` بدون `key` یکتا → error
- `onReorder` index adjustment — newIndex باید adjust شود
- `confirmDismiss` برای destructive actions

## جمع‌بندی
Dismissible برای swipe actions؛ ReorderableListView برای drag reorder.

**جلسهٔ بعد:** پروژهٔ فرم‌ها.

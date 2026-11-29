# پاسخ تمرین‌های جلسه ۴۹

## آسان
```dart
class MyCard extends StatelessWidget {
  final String title;
  final String body;
  const MyCard({super.key, required this.title, required this.body});

  @override
  Widget build(BuildContext context) {
    return Card(child: Padding(
      padding: const EdgeInsets.all(16),
      child: Column(children: [
        Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        Text(body),
      ]),
    ));
  }
}
```

## متوسط
```dart
// composition
Scaffold(
  body: Column(children: [
    HeaderWidget(),
    ContentWidget(data: data),
    FooterWidget(),
  ]),
)

// Theme
final theme = Theme.of(context);
Text('Hi', style: TextStyle(color: theme.colorScheme.primary));
```

## سخت
```dart
class ItemTile<T> extends StatelessWidget {
  final T item;
  final String Function(T) titleBuilder;
  final Widget Function(T)? trailingBuilder;
  const ItemTile({super.key, required this.item, required this.titleBuilder, this.trailingBuilder});
  // ...
}

// key برای identity در lists
ListView(children: items.map((i) => ItemTile(key: ValueKey(i.id), item: i)).toList())
```

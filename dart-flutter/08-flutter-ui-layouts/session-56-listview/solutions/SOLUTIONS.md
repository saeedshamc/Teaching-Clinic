# پاسخ تمرین‌های جلسه ۵۶

## آسان
```dart
ListView.builder(
  itemCount: 100,
  itemBuilder: (context, i) => ListTile(title: Text('Item $i')),
)

ListView.separated(
  itemCount: items.length,
  itemBuilder: (context, i) => ItemTile(items[i]),
  separatorBuilder: (context, i) => const Divider(),
)
```

## متوسط
```dart
GridView.count(
  crossAxisCount: 3,
  children: items.map((i) => Card(child: Text(i))).toList(),
)

SizedBox(
  height: 150,
  child: ListView(scrollDirection: Axis.horizontal, children: [...]),
)
```

## سخت
```dart
Column(children: [
  SizedBox(height: 120, child: ListView(scrollDirection: Axis.horizontal, ...)),
  Expanded(child: ListView.builder(...)),
])

GridView.builder(
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 2,
    childAspectRatio: 1.5, // width/height
  ),
  ...
)
```

# پاسخ تمرین‌های جلسه ۵۷

## آسان
```dart
CustomScrollView(
  slivers: [
    SliverAppBar(expandedHeight: 150, flexibleSpace: FlexibleSpaceBar(title: Text('Title'))),
    SliverToBoxAdapter(child: Text('Header')),
  ],
)
```

## متوسط
```dart
SliverList(
  delegate: SliverChildBuilderDelegate(
    (context, i) => ListTile(title: Text('Item $i')),
    childCount: 100,
  ),
)

SliverGrid(
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2),
  delegate: SliverChildBuilderDelegate(
    (context, i) => GridItem(i),
    childCount: 50,
  ),
)
```

## سخت
```dart
SliverAppBar(
  expandedHeight: 200,
  floating: true,
  pinned: true,
  snap: true,
  flexibleSpace: FlexibleSpaceBar(background: Image.network(url)),
)

// Nested
CustomScrollView(slivers: [
  SliverToBoxAdapter(child: Header()),
  SliverPersistentHeader(delegate: ...), // pinned header
  SliverList(...),
])
```

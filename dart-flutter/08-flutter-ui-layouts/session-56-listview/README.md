# جلسه ۵۶ — ListView و GridView در Flutter

## اهداف یادگیری
- `ListView` — vertical/horizontal scrolling lists
- `ListView.builder` برای large lists (lazy)
- `ListView.separated` با dividers
- `GridView` — grid layouts
- `GridView.builder` و `GridView.count`
- `scrollDirection`, `physics`, `padding`

## پیش‌نیازها
- جلسه‌های ۵۴–۵۵

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### ListView variants
```dart
// 1. Default — همهٔ children یکجا ساخته می‌شوند
ListView(children: [Text('A'), Text('B'), ...])

// 2. Builder — lazy، فقط visible items ساخته می‌شوند
ListView.builder(
  itemCount: 1000,
  itemBuilder: (context, index) => ListTile(title: Text('Item $index')),
)

// 3. Separated — با divider بین items
ListView.separated(
  itemCount: items.length,
  itemBuilder: (context, i) => ItemTile(items[i]),
  separatorBuilder: (context, i) => const Divider(),
)
```

### Horizontal ListView
```dart
SizedBox(
  height: 120,
  child: ListView(
    scrollDirection: Axis.horizontal,
    children: [...],
  ),
)
```

### GridView
```dart
// GridView.count — fixed cross-axis count
GridView.count(
  crossAxisCount: 2,
  children: [Card(...), Card(...)],
)

// GridView.builder — lazy
GridView.builder(
  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 2,
    childAspectRatio: 1.5,
    crossAxisSpacing: 8,
    mainAxisSpacing: 8,
  ),
  itemCount: items.length,
  itemBuilder: (context, i) => ItemCard(items[i]),
)
```

### Scroll physics
```dart
ListView(
  physics: const BouncingScrollPhysics(), // iOS-style bounce
  // physics: const ClampingScrollPhysics(), // Android-style
  // physics: const NeverScrollableScrollPhysics(), // disable scroll
)
```

### Nested scrolling
```dart
// Horizontal list inside vertical page
Column(
  children: [
    SizedBox(height: 100, child: ListView(scrollDirection: Axis.horizontal, ...)),
    Expanded(child: ListView(...)), // vertical
  ],
)
```

## کد مهم

`lib/main.dart` — ListView variants + GridView demos.

## خطاهای رایج
- `ListView` بدون `Expanded`/`SizedBox` height در Column → unbounded error
- `GridView` با `crossAxisCount: 0` → error
- `itemBuilder` که index را درست handle نکند → wrong items
- Horizontal ListView بدون height constraint → error

## جمع‌بندی
- `ListView.builder` برای lists بزرگ (lazy)
- `ListView.separated` برای dividers
- `GridView.builder` برای grids
- `scrollDirection` برای horizontal
- `physics` برای scroll behavior

**جلسهٔ بعد:** Slivers.

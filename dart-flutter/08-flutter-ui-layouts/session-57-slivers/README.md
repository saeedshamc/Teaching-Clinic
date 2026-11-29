# جلسه ۵۷ — Slivers در Flutter

## اهداف یادگیری
- Sliver چیست و چه مشکلی حل می‌کند
- `CustomScrollView` با Sliver widgets
- `SliverAppBar` — collapsing app bar
- `SliverList` و `SliverGrid` — lazy lists
- `SliverToBoxAdapter` برای non-sliver widgets
- Nested slivers و sliver geometry

## پیش‌نیازها
- جلسات ۵۴–۵۶

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### مشکل Slivers
`ListView` و `GridView` برای simple scrolling خوب‌اند، ولی برای complex effects (collapsing headers, parallax) نیاز به Slivers است.

### CustomScrollView
```dart
CustomScrollView(
  slivers: [
    SliverAppBar(...),           // collapsible header
    SliverToBoxAdapter(...),     // regular widget
    SliverList(...),             // lazy list
    SliverGrid(...),             // lazy grid
  ],
)
```

### SliverAppBar
```dart
SliverAppBar(
  expandedHeight: 200,
  floating: true,       // shows on scroll up
  pinned: true,         // stays at top
  snap: true,           // snaps open/closed
  flexibleSpace: FlexibleSpaceBar(
    title: Text('Title'),
    background: Image.network(url, fit: BoxFit.cover),
  ),
)
```

### SliverList و SliverGrid
```dart
SliverList(
  delegate: SliverChildBuilderDelegate(
    (context, index) => ListTile(title: Text('Item $index')),
    childCount: 100,
  ),
)

SliverGrid(
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2),
  delegate: SliverChildBuilderDelegate(
    (context, index) => GridItem(index),
    childCount: 50,
  ),
)
```

### SliverToBoxAdapter
برای widgetهای normal (non-sliver) داخل CustomScrollView:
```dart
SliverToBoxAdapter(
  child: Padding(
    padding: EdgeInsets.all(16),
    child: Text('Header'),
  ),
)
```

### Sliver geometry
```dart
SliverPadding(
  padding: EdgeInsets.all(16),
  sliver: SliverList(...),
)

SliverSafeArea(
  sliver: SliverList(...), // respects safe area
)
```

## کد مهم

`lib/main.dart` — CustomScrollView با SliverAppBar, SliverList, SliverGrid.

## خطاهای رایج
- `ListView` داخل `CustomScrollView` → nested scrolling issues
- `SliverToBoxAdapter` را فراموش کردن برای normal widgets
- `SliverAppBar` بدون `expandedHeight` → collapse نمی‌شود
- `SliverGrid` با delegate اشتباه → error

## جمع‌بندی
- Slivers برای complex scroll effects
- `CustomScrollView` container برای slivers
- `SliverAppBar` برای collapsing header
- `SliverList`/`SliverGrid` برای lazy content
- `SliverToBoxAdapter` برای regular widgets

**جلسهٔ بعد:** Material 3 و Theming.

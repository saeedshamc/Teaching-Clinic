# پاسخ تمرین‌های جلسه ۱۲۷

## آسان

### ۱. compute for sorting
```dart
import 'package:flutter/foundation.dart';

List<Product> sortProducts(List<Product> products, String sortBy) {
  final sorted = List<Product>.from(products);
  switch (sortBy) {
    case 'price':
      sorted.sort((a, b) => a.price.compareTo(b.price));
      break;
    case 'name':
      sorted.sort((a, b) => a.name.compareTo(b.name));
      break;
  }
  return sorted;
}

// In async context:
final sorted = await compute(sortProducts, {'products': products, 'sortBy': 'price'});
```

### ۲. debugPrint lifecycle
```dart
@override
void initState() {
  super.initState();
  debugPrint('CatalogPage initState');
}

@override
void didChangeDependencies() {
  super.didChangeDependencies();
  debugPrint('CatalogPage didChangeDependencies');
}

@override
void dispose() {
  debugPrint('CatalogPage dispose');
  super.dispose();
}
```

## متوسط

### ۳. CachedNetworkImage
```yaml
dependencies:
  cached_network_image: ^3.x
```
```dart
CachedNetworkImage(
  imageUrl: product.imageUrl,
  placeholder: (context, url) => const CircularProgressIndicator(),
  errorWidget: (context, url, error) => const Icon(Icons.error),
  memCacheWidth: 100,
)
```

### ۴. Key
```dart
ListView.builder(
  itemCount: products.length,
  itemBuilder: (context, i) => RepaintBoundary(
    child: _ProductCard(
      key: ValueKey(products[i].id),
      product: products[i],
    ),
  ),
)
```

## سخت

### ۵. Performance tab
1. `flutter run`
2. DevTools → Performance
3. `Record` را بزنید
4. روی اپ scroll و interaction کنید
5. `Stop` را بزنید
6. Frame chart را ببینید — green = UI, blue = Raster

### ۶. Memory tab
1. DevTools → Memory
2. `Take Heap Snapshot` قبل و بعد از scroll
3. `Diff` را ببینید
4. `Retained Size` برای objectهای بزرگ

### ۷. PERFORMANCE.md
```markdown
# Performance Report

## Measurements
- Frame time: Xms (before) → Yms (after)
- Rebuilds: N per interaction
- Memory: X MB (before) → Y MB (after)

## Optimizations Applied
- const constructors
- ListView.builder
- RepaintBoundary
- ValueNotifier for state
- compute for heavy work

## Results
- Frame time improved by X%
- Memory usage reduced by Y%
```

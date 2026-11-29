# جلسه ۱۳۶ — RTL و Accessibility (Semantics)

## اهداف یادگیری
- `Directionality` و RTL layout
- `Semantics` widget برای screen readers
- `semanticLabel`, `semanticHint`, `semanticValue`
- Accessibility testing با `tester.getSemantics`
- Focus order و keyboard navigation

## پیش‌نیازها
- جلسه ۱۳۵ (Localization)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### RTL در Flutter
```dart
// Global RTL
MaterialApp(
  locale: Locale('fa'),
  // flutter_localizations خودکار RTL را تشخیص می‌دهد
)

// یا دستی
Directionality(
  textDirection: TextDirection.rtl,
  child: MyWidget(),
)
```

### Directionality-aware widgets
- `Row` و `Column` به‌طور خودکار RTL را respect می‌کنند
- `Icons.arrow_back` به‌طور خودکار flip می‌شود در RTL
- `EdgeInsetsDirectional` برای padding/margin که RTL-aware است

```dart
// Bad — fixed left/right
Padding(
  padding: EdgeInsets.only(left: 16),
)

// Good — RTL-aware
Padding(
  padding: EdgeInsetsDirectional.only(start: 16),
)
```

### Semantics Widget
```dart
// Semantic label for screen reader
Semantics(
  label: 'Delete item',
  child: IconButton(
    icon: Icon(Icons.delete),
    onPressed: _delete,
  ),
)

// Semantic button
Semantics(
  button: true,
  label: 'Submit form',
  child: ElevatedButton(...),
)

// Semantic value
Semantics(
  value: '5 items',
  child: Text('5'),
)
```

### semanticLabel در widgets
```dart
IconButton(
  icon: Icon(Icons.favorite),
  tooltip: 'Add to favorites', // screen reader reads this
)

Image.network(
  url,
  semanticLabel: 'Product photo', // screen reader
)
```

### Accessibility Testing
```dart
testWidgets('button has semantic label', (tester) async {
  await tester.pumpWidget(MyApp());
  
  final semantics = tester.getSemantics(find.byType(MyButton));
  expect(semantics.label, 'Submit');
  expect(semantics.flags & SemanticsFlag.isButton, SemanticsFlag.isButton);
});
```

### Focus and Keyboard
```dart
// Focus order
FocusTraversalGroup(
  child: Column(children: [...]),
)

// Keyboard navigation
Focus(
  autofocus: true,
  child: TextField(...),
)
```

## خطاهای رایج
- `EdgeInsets.only(left:)` در RTL → layout می‌شکند
- فراموش کردن `semanticLabel` برای images → screen reader نمی‌خواند
- `Icon` بدون `tooltip` → accessibility issue
- `GestureDetector` بدون `Semantics` → not accessible

## کد این جلسه
`lib/main.dart` یک app با RTL toggle + Semantics demos می‌سازد.

## جمع‌بندی
- `Directionality` و `EdgeInsetsDirectional` برای RTL
- `Semantics` برای screen readers
- `semanticLabel` و `tooltip` برای widgets
- `tester.getSemantics` برای accessibility testing

**جلسه بعد:** جلسه ۱۳۷ — پروژهٔ i18n capstone.

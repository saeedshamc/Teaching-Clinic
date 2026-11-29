# پاسخ تمرین‌های جلسه ۱۳۶

## آسان

### ۱. EdgeInsetsDirectional
```dart
// Before
Padding(padding: EdgeInsets.only(left: 16, right: 16))

// After
Padding(padding: EdgeInsetsDirectional.only(start: 16, end: 16))
```

### ۲. semanticLabel
```dart
Image.network(
  url,
  semanticLabel: 'Product photo for item $itemName',
)
```

## متوسط

### ۳. Accessibility test
```dart
testWidgets('button has semantic label', (tester) async {
  await tester.pumpWidget(MyApp());
  final semantics = tester.getSemantics(find.byType(Semantics));
  expect(semantics.label, 'Delete');
});
```

### ۴. FocusTraversalGroup
```dart
FocusTraversalGroup(
  policy: OrderedTraversalPolicy(),
  child: Column(children: [
    TextField(),
    TextField(),
    ElevatedButton(),
  ]),
)
```

## سخت

### ۵. Custom Semantics
```dart
class AccessibleButton extends StatelessWidget {
  final String label;
  final VoidCallback onTap;

  const AccessibleButton({required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: label,
      child: GestureDetector(
        onTap: onTap,
        child: Container(...),
      ),
    );
  }
}
```

### ۶. ExcludeSemantics
```dart
ExcludeSemantics(
  child: DecorativeWidget(), // screen reader ignores this
)
```

### ۷. MergeSemantics
```dart
MergeSemantics(
  child: Row(children: [
    Icon(Icons.star),
    Text('4.5 rating'),
  ]),
)
// Screen reader reads: "4.5 rating" as one element
```

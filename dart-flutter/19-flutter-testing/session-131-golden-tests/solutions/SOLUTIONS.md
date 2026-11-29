# پاسخ تمرین‌های جلسه ۱۳۱

## آسان

### ۱. ProfileCard golden
```dart
testWidgets('ProfileCard golden', (tester) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: Center(
        child: ProfileCard(
          name: 'Saeed',
          email: 'saeed@example.com',
          avatarUrl: '',
        ),
      ),
    ),
  ));
  await expectLater(
    find.byType(ProfileCard),
    matchesGoldenFile('goldens/profile_card.png'),
  );
});
```

### ۲. Update goldens
```bash
flutter test --update-goldens
# Golden files در test/goldens/ ساخته می‌شوند
```

## متوسط

### ۳. CustomButton states
```dart
testWidgets('button states', (tester) async {
  for (final state in ButtonState.values) {
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: Center(
          child: CustomButton(label: state.name, state: state),
        ),
      ),
    ));
    await expectLater(
      find.byType(CustomButton),
      matchesGoldenFile('goldens/button_${state.name}.png'),
    );
  }
});
```

### ۴. ListTile golden
```dart
testWidgets('ListTile golden', (tester) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: ListTile(
        leading: Icon(Icons.person),
        title: Text('John Doe'),
        subtitle: Text('john@example.com'),
        trailing: Icon(Icons.chevron_right),
      ),
    ),
  ));
  await expectLater(
    find.byType(ListTile),
    matchesGoldenFile('goldens/list_tile.png'),
  );
});
```

## سخت

### ۵. Surface size
```dart
testWidgets('responsive golden', (tester) async {
  // Mobile size
  tester.view.physicalSize = const Size(375, 812);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.reset);

  await tester.pumpWidget(MyApp());
  await expectLater(find.byType(MyApp),
    matchesGoldenFile('goldens/mobile.png'));

  // Desktop size
  tester.view.physicalSize = const Size(1920, 1080);
  await tester.pumpWidget(MyApp());
  await expectLater(find.byType(MyApp),
    matchesGoldenFile('goldens/desktop.png'));
});
```

### ۶. CI golden management
```yaml
# GitHub Actions
- name: Update goldens
  run: flutter test --update-goldens
- name: Run tests
  run: flutter test
```

### ۷. Dark mode golden
```dart
testWidgets('dark mode', (tester) async {
  await tester.pumpWidget(MaterialApp(
    theme: ThemeData.dark(),
    home: MyWidget(),
  ));
  await expectLater(find.byType(MyWidget),
    matchesGoldenFile('goldens/dark_mode.png'));
});
```

# پاسخ تمرین‌های جلسه ۱۳۲

## آسان

### ۱. Mock UserRepository
```dart
class MockUserRepository extends Mock implements UserRepository {}

test('getUser returns user', () async {
  when(() => mockRepo.getUser(1)).thenAnswer(
    (_) async => const User(id: 1, name: 'Ali', email: 'ali@test.com'),
  );
  final user = await service.getUser(1);
  expect(user.name, 'Ali');
});
```

### ۲. verify saveUser
```dart
test('saveUser calls repo', () async {
  when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
  await service.saveUser(const User(id: 1, name: 'Ali', email: 'a@b.com'));
  verify(() => mockRepo.saveUser(any())).called(1);
});
```

## متوسط

### ۳. any()
```dart
when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
await service.saveUser(anyUser);
verify(() => mockRepo.saveUser(any())).called(1);
```

### ۴. captureAny
```dart
final captured = verify(() => mockRepo.saveUser(captureAny())).captured;
final savedUser = captured.first as User;
expect(savedUser.name, 'Ali');
```

## سخت

### ۵. Mock Bloc
```dart
class MockBloc extends Mock implements Bloc<Event, State> {}

when(() => mockBloc.state).thenReturn(LoadedState());
whenListen(mockBloc.stream, Stream.fromIterable([LoadedState()]));
```

### ۶. whenListen
```dart
whenListen(
  mockBloc.stream,
  Stream.fromIterable([LoadingState(), LoadedState()]),
);
// در widget test:
await tester.pumpWidget(BlocProvider.value(value: mockBloc, child: MyWidget()));
await tester.pumpAndSettle();
expect(find.text('Loaded'), findsOneWidget);
```

### ۷. registerFallbackValue
```dart
// در setUp:
registerFallbackValue(const User(id: 0, name: '', email: ''));

// برای custom types که mocktail نمی‌تواند بسازد
when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
```

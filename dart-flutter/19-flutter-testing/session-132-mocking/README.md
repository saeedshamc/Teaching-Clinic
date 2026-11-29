# جلسه ۱۳۲ — Mocking با mocktail

## اهداف یادرسی
- `mocktail` برای ساخت mock objects
- `when` و `verify` برای stub و verify
- Mock کردن classes و functions
- `any` و `captureAny` برای argument matching
- Mock کردن async functions

## پیش‌نیازها
- جلسات ۱۲۸–۱۳۱ (Testing basics)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### چرا Mock؟
- تست کردن کد بدون وابستگی واقعی (API, database, file)
- کنترل دقیق رفتار dependency
- تست کردن edge cases که در real hard to reproduce

### mocktail vs mockito
- `mocktail` بدون code generation — ساده‌تر
- `mockito` با `@GenerateMocks` — قدرتمندتر برای complex cases

### Basic Mock
```dart
import 'package:mocktail/mocktail.dart';

class MockDatabase extends Mock implements Database {}

void main() {
  late MockDatabase mockDb;

  setUp(() {
    mockDb = MockDatabase();
  });

  test('getUser returns user', () async {
    // Arrange
    when(() => mockDb.getUser(1)).thenAnswer(
      (_) async => User(id: 1, name: 'Ali'),
    );

    // Act
    final user = await mockDb.getUser(1);

    // Assert
    expect(user.name, 'Ali');
    verify(() => mockDb.getUser(1)).called(1);
  });
}
```

### when برای stub
```dart
when(() => mockRepo.getItems()).thenReturn([item1, item2]);
when(() => mockRepo.getItems()).thenThrow(Exception('Error'));
when(() => mockRepo.getItems()).thenAnswer((_) async => [item1]);
```

### verify برای check calls
```dart
verify(() => mockDb.insert(user)).called(1);
verify(() => mockDb.insert(any())).called(1);
verifyNever(() => mockDb.delete(any()));
verify(() => mockDb.getUser(1)).called(greaterThan(0));
```

### any و captureAny
```dart
when(() => mockDb.save(any())).thenReturn(true);

final result = await service.save(user);

verify(() => mockDb.save(captureAny())).called(1);
final captured = verify(() => mockDb.save(captureAny())).captured;
expect(captured.first, user);
```

### Mock کردن Flutter widgets
```dart
class MockBloc extends Mock implements Bloc<Event, State> {}

// In test:
when(() => mockBloc.state).thenReturn(LoadedState());
whenListen(mockBloc.stream, Stream.fromIterable([LoadedState()]));
```

## خطاهای رایج
- فراموش کردن `when` قبل از call → `MissingStubError`
- `any()` بدون `registerFallbackValue` برای custom types
- verify قبل از action → call هنوز اتفاق نیفتاده
- Mock کردن concrete class به‌جای interface → hard to maintain

## کد این جلسه
`lib/main.dart` یک app با service + `test/mock_test.dart` تست‌های mocktail.

## جمع‌بندی
- `Mock` برای ساخت mock
- `when` برای stub, `verify` برای check
- `any`, `captureAny` برای argument matching
- `thenAnswer` برای async, `thenReturn` برای sync

**جلسه بعد:** جلسه ۱۳۳ — Lint و dart analyze.

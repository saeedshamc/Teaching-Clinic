import 'package:flutter_test/flutter_test.dart';
import 'package:mocktail/mocktail.dart';
import 'package:session132/main.dart';

class MockUserRepository extends Mock implements UserRepository {}

void main() {
  late MockUserRepository mockRepo;
  late UserService service;

  setUp(() {
    mockRepo = MockUserRepository();
    service = UserService(mockRepo);
    registerFallbackValue(
        const User(id: 0, name: '', email: ''));
  });

  test('getUser success', () async {
    when(() => mockRepo.getUser(1)).thenAnswer(
      (_) async => const User(id: 1, name: 'Ali', email: 'ali@test.com'),
    );
    final user = await service.getUser(1);
    expect(user.name, 'Ali');
    verify(() => mockRepo.getUser(1)).called(1);
  });

  test('getUser not found', () async {
    when(() => mockRepo.getUser(999)).thenAnswer((_) async => throw Exception('Not found'));
    await expectLater(service.getUser(999), throwsA(isA<Exception>()));
  });

  test('getUsers multiple', () async {
    when(() => mockRepo.getUsers()).thenAnswer((_) async => [
      const User(id: 1, name: 'Ali', email: 'a@b.com'),
      const User(id: 2, name: 'Sara', email: 's@b.com'),
      const User(id: 3, name: 'Reza', email: 'r@b.com'),
    ]);
    final users = await service.getUsers();
    expect(users.length, 3);
    expect(users[1].name, 'Sara');
  });

  test('getUsers empty', () async {
    when(() => mockRepo.getUsers()).thenAnswer((_) async => []);
    final users = await service.getUsers();
    expect(users, isEmpty);
  });

  test('saveUser called once', () async {
    when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
    await service.saveUser(const User(id: 1, name: 'Ali', email: 'a@b.com'));
    verify(() => mockRepo.saveUser(any())).called(1);
    verifyNever(() => mockRepo.getUser(any()));
  });

  test('saveUser captures argument', () async {
    when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
    const user = User(id: 5, name: 'Test', email: 'test@test.com');
    await service.saveUser(user);
    final captured = verify(() => mockRepo.saveUser(captureAny())).captured;
    expect(captured.first.id, 5);
    expect(captured.first.name, 'Test');
  });

  test('saveUser does not call getUser', () async {
    when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});
    await service.saveUser(const User(id: 1, name: 'Ali', email: 'a@b.com'));
    verifyNever(() => mockRepo.getUser(1));
    verifyNever(() => mockRepo.getUsers());
  });

  test('getUser called multiple times', () async {
    when(() => mockRepo.getUser(1)).thenAnswer(
      (_) async => const User(id: 1, name: 'Ali', email: 'a@b.com'),
    );
    await service.getUser(1);
    await service.getUser(1);
    verify(() => mockRepo.getUser(1)).called(2);
  });
}

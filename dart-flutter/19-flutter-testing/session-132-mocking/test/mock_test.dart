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

  group('UserService with mock', () {
    test('getUser returns user from repo', () async {
      // Arrange
      when(() => mockRepo.getUser(1)).thenAnswer(
        (_) async => const User(id: 1, name: 'Ali', email: 'ali@test.com'),
      );

      // Act
      final user = await service.getUser(1);

      // Assert
      expect(user.id, 1);
      expect(user.name, 'Ali');
      verify(() => mockRepo.getUser(1)).called(1);
    });

    test('getUsers returns list', () async {
      when(() => mockRepo.getUsers()).thenAnswer(
        (_) async => [
          const User(id: 1, name: 'Ali', email: 'ali@test.com'),
          const User(id: 2, name: 'Sara', email: 'sara@test.com'),
        ],
      );

      final users = await service.getUsers();

      expect(users.length, 2);
      expect(users.first.name, 'Ali');
      verify(() => mockRepo.getUsers()).called(1);
    });

    test('saveUser calls repo', () async {
      when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});

      await service.saveUser(const User(id: 3, name: 'Reza', email: 'reza@test.com'));

      verify(() => mockRepo.saveUser(any())).called(1);
    });

    test('getUser throws when repo throws', () async {
      when(() => mockRepo.getUser(999)).thenAnswer((_) async => throw Exception('Not found'));

      await expectLater(
        service.getUser(999),
        throwsA(isA<Exception>()),
      );
    });

    test('getUsers returns empty list', () async {
      when(() => mockRepo.getUsers()).thenAnswer((_) async => []);

      final users = await service.getUsers();

      expect(users, isEmpty);
    });

    test('saveUser captures argument', () async {
      when(() => mockRepo.saveUser(any())).thenAnswer((_) async {});

      const user = User(id: 5, name: 'Test', email: 'test@test.com');
      await service.saveUser(user);

      final captured = verify(() => mockRepo.saveUser(captureAny())).captured;
      expect(captured.first, user);
    });
  });
}

import 'package:flutter_test/flutter_test.dart';
import 'package:mocktail/mocktail.dart';
import 'package:session134/main.dart';

class MockExpenseRepository extends Mock implements ExpenseRepository {}

void main() {
  late MockExpenseRepository mockRepo;
  late ExpenseService service;

  setUp(() {
    mockRepo = MockExpenseRepository();
    service = ExpenseService(mockRepo);
    registerFallbackValue(Expense(
      id: '',
      title: '',
      amount: 0,
      category: '',
      date: DateTime.now(),
    ));
  });

  test('getExpenses returns list', () async {
    when(() => mockRepo.getAll()).thenAnswer((_) async => [
      Expense(id: '1', title: 'Food', amount: 10, category: 'Food', date: DateTime.now()),
    ]);
    final expenses = await service.getExpenses();
    expect(expenses.length, 1);
  });

  test('addExpense calls repo', () async {
    when(() => mockRepo.add(any())).thenAnswer((_) async {});
    await service.addExpense(Expense(
      id: '1', title: 'Test', amount: 5, category: 'Misc', date: DateTime.now(),
    ));
    verify(() => mockRepo.add(any())).called(1);
  });

  test('getTotal sums amounts', () async {
    when(() => mockRepo.getAll()).thenAnswer((_) async => [
      Expense(id: '1', title: 'A', amount: 10, category: 'Food', date: DateTime.now()),
      Expense(id: '2', title: 'B', amount: 20, category: 'Transport', date: DateTime.now()),
    ]);
    final total = await service.getTotal();
    expect(total, 30.0);
  });

  testWidgets('ExpensePage shows total', (WidgetTester tester) async {
    await tester.pumpWidget(const ExpenseApp());
    await tester.pumpAndSettle();
    expect(find.text('Total'), findsOneWidget);
  });
}

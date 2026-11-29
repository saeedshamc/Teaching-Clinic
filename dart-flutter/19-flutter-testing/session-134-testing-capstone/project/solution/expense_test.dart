import 'package:flutter_test/flutter_test.dart';
import 'package:session134/main.dart';

void main() {
  group('Expense model', () {
    final expense = Expense(
      id: '1',
      title: 'Lunch',
      amount: 15.50,
      category: 'Food',
      date: DateTime(2024, 1, 15),
    );

    test('has correct properties', () {
      expect(expense.id, '1');
      expect(expense.title, 'Lunch');
      expect(expense.amount, 15.50);
      expect(expense.category, 'Food');
    });

    test('copyWith updates fields', () {
      final updated = expense.copyWith(title: 'Dinner', amount: 25.0);
      expect(updated.title, 'Dinner');
      expect(updated.amount, 25.0);
      expect(updated.id, '1'); // unchanged
    });
  });

  group('MemoryExpenseRepository', () {
    late MemoryExpenseRepository repo;

    setUp(() {
      repo = MemoryExpenseRepository();
    });

    test('add and getAll', () async {
      await repo.add(Expense(
        id: '1', title: 'Test', amount: 10,
        category: 'Food', date: DateTime.now(),
      ));
      final all = await repo.getAll();
      expect(all.length, 1);
    });

    test('delete removes expense', () async {
      await repo.add(Expense(
        id: '1', title: 'Test', amount: 10,
        category: 'Food', date: DateTime.now(),
      ));
      await repo.delete('1');
      final all = await repo.getAll();
      expect(all, isEmpty);
    });

    test('getByCategory filters', () async {
      await repo.add(Expense(
        id: '1', title: 'Lunch', amount: 10,
        category: 'Food', date: DateTime.now(),
      ));
      await repo.add(Expense(
        id: '2', title: 'Bus', amount: 5,
        category: 'Transport', date: DateTime.now(),
      ));
      final food = await repo.getByCategory('Food');
      expect(food.length, 1);
      expect(food.first.title, 'Lunch');
    });
  });

  group('ExpenseService', () {
    late ExpenseService service;
    late MemoryExpenseRepository repo;

    setUp(() {
      repo = MemoryExpenseRepository();
      service = ExpenseService(repo);
    });

    test('getTotal sums all expenses', () async {
      await repo.add(Expense(
        id: '1', title: 'A', amount: 10,
        category: 'Food', date: DateTime.now(),
      ));
      await repo.add(Expense(
        id: '2', title: 'B', amount: 20,
        category: 'Transport', date: DateTime.now(),
      ));
      expect(await service.getTotal(), 30.0);
    });

    test('getByCategory delegates to repo', () async {
      await repo.add(Expense(
        id: '1', title: 'Lunch', amount: 10,
        category: 'Food', date: DateTime.now(),
      ));
      final food = await service.getByCategory('Food');
      expect(food.length, 1);
    });
  });
}

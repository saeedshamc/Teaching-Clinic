import 'package:flutter/material.dart';

/// Expense model
class Expense {
  final String id;
  final String title;
  final double amount;
  final String category;
  final DateTime date;

  const Expense({
    required this.id,
    required this.title,
    required this.amount,
    required this.category,
    required this.date,
  });

  Expense copyWith({
    String? id,
    String? title,
    double? amount,
    String? category,
    DateTime? date,
  }) {
    return Expense(
      id: id ?? this.id,
      title: title ?? this.title,
      amount: amount ?? this.amount,
      category: category ?? this.category,
      date: date ?? this.date,
    );
  }
}

/// Repository interface
abstract class ExpenseRepository {
  Future<List<Expense>> getAll();
  Future<void> add(Expense expense);
  Future<void> delete(String id);
  Future<List<Expense>> getByCategory(String category);
}

/// In-memory implementation
class MemoryExpenseRepository implements ExpenseRepository {
  final List<Expense> _expenses = [];

  @override
  Future<List<Expense>> getAll() async => List.unmodifiable(_expenses);

  @override
  Future<void> add(Expense expense) async {
    _expenses.add(expense);
  }

  @override
  Future<void> delete(String id) async {
    _expenses.removeWhere((e) => e.id == id);
  }

  @override
  Future<List<Expense>> getByCategory(String category) async {
    return _expenses.where((e) => e.category == category).toList();
  }
}

/// Service
class ExpenseService {
  final ExpenseRepository _repo;

  ExpenseService(this._repo);

  Future<List<Expense>> getExpenses() => _repo.getAll();
  Future<void> addExpense(Expense expense) => _repo.add(expense);
  Future<void> deleteExpense(String id) => _repo.delete(id);
  Future<List<Expense>> getByCategory(String category) =>
      _repo.getByCategory(category);

  Future<double> getTotal() async {
    final expenses = await _repo.getAll();
    return expenses.fold<double>(0.0, (sum, e) => sum + e.amount);
  }
}

void main() => runApp(const ExpenseApp());

class ExpenseApp extends StatelessWidget {
  const ExpenseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Expense Tracker',
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const ExpensePage(),
    );
  }
}

class ExpensePage extends StatefulWidget {
  const ExpensePage({super.key});

  @override
  State<ExpensePage> createState() => _ExpensePageState();
}

class _ExpensePageState extends State<ExpensePage> {
  final _repo = MemoryExpenseRepository();
  late final ExpenseService _service;
  List<Expense> _expenses = [];
  double _total = 0;

  @override
  void initState() {
    super.initState();
    _service = ExpenseService(_repo);
    _load();
  }

  Future<void> _load() async {
    final expenses = await _service.getExpenses();
    final total = await _service.getTotal();
    if (mounted) {
      setState(() {
        _expenses = expenses;
        _total = total;
      });
    }
  }

  Future<void> _addExpense() async {
    final expense = Expense(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      title: 'Test Expense',
      amount: 25.0,
      category: 'Food',
      date: DateTime.now(),
    );
    await _service.addExpense(expense);
    _load();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Expenses')),
      body: Column(
        children: [
          Card(
            child: ListTile(
              title: const Text('Total'),
              trailing: Text('\$${_total.toStringAsFixed(2)}',
                  style: const TextStyle(fontSize: 20)),
            ),
          ),
          Expanded(
            child: _expenses.isEmpty
                ? const Center(child: Text('No expenses'))
                : ListView.builder(
                    itemCount: _expenses.length,
                    itemBuilder: (context, i) => ListTile(
                          leading: CircleAvatar(
                            child: Text(_expenses[i].category[0]),
                          ),
                          title: Text(_expenses[i].title),
                          subtitle: Text(_expenses[i].category),
                          trailing: Text(
                              '\$${_expenses[i].amount.toStringAsFixed(2)}'),
                        ),
                  ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addExpense,
        child: const Icon(Icons.add),
      ),
    );
  }
}

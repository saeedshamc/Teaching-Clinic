// Expense Tracker — پاسخ پروژهٔ جلسه ۵۳
import 'package:flutter/material.dart';

void main() => runApp(const ExpenseApp());

class Expense {
  final double amount;
  final String category;
  final String note;
  final DateTime date;
  const Expense(this.amount, this.category, this.note, this.date);

  IconData get icon => switch (category) {
        'Food' => Icons.restaurant,
        'Transport' => Icons.directions_car,
        'Bills' => Icons.receipt_long,
        'Other' => Icons.category,
        _ => Icons.attach_money,
      };
}

class ExpenseApp extends StatelessWidget {
  const ExpenseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Expenses',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.red),
        useMaterial3: true,
      ),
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
  final _expenses = <Expense>[
    Expense(15, 'Food', 'Lunch', DateTime.now()),
    Expense(10, 'Transport', 'Taxi', DateTime.now()),
    Expense(80, 'Food', 'Groceries', DateTime.now()),
  ];

  double get _total => _expenses.fold(0, (sum, e) => sum + e.amount);

  Future<void> _addExpense() async {
    final result = await Navigator.push<Expense>(
      context,
      MaterialPageRoute(builder: (_) => const AddExpensePage()),
    );
    if (result != null) setState(() => _expenses.insert(0, result));
  }

  void _deleteExpense(int index) {
    setState(() => _expenses.removeAt(index));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Expenses'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(30),
          child: Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Text(
              'Total: \$${_total.toStringAsFixed(2)}',
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
          ),
        ),
      ),
      body: _expenses.isEmpty
          ? const Center(child: Text('No expenses'))
          : ListView.builder(
              itemCount: _expenses.length,
              itemBuilder: (context, i) {
                final e = _expenses[i];
                return Card(
                  margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  child: ListTile(
                    leading: CircleAvatar(child: Icon(e.icon)),
                    title: Text(e.note),
                    subtitle: Text('${e.category} • ${e.date.day}/${e.date.month}'),
                    trailing: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text('-\$${e.amount.toStringAsFixed(0)}',
                            style: const TextStyle(color: Colors.red, fontWeight: FontWeight.bold)),
                        IconButton(
                          icon: const Icon(Icons.delete_outline, size: 20),
                          onPressed: () => _deleteExpense(i),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addExpense,
        child: const Icon(Icons.add),
      ),
    );
  }
}

class AddExpensePage extends StatefulWidget {
  const AddExpensePage({super.key});

  @override
  State<AddExpensePage> createState() => _AddExpensePageState();
}

class _AddExpensePageState extends State<AddExpensePage> {
  final _amountController = TextEditingController();
  final _noteController = TextEditingController();
  String _category = 'Food';
  static const categories = ['Food', 'Transport', 'Bills', 'Other'];

  @override
  void dispose() {
    _amountController.dispose();
    _noteController.dispose();
    super.dispose();
  }

  void _save() {
    final amount = double.tryParse(_amountController.text);
    final note = _noteController.text.trim();
    if (amount == null || amount <= 0 || note.isEmpty) return;
    Navigator.pop(context, Expense(amount, _category, note, DateTime.now()));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Expense'),
        actions: [IconButton(icon: const Icon(Icons.check), onPressed: _save)],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            TextField(
              controller: _amountController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'Amount', prefixText: '\$ ', border: OutlineInputBorder()),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _noteController,
              decoration: const InputDecoration(labelText: 'Note', border: OutlineInputBorder()),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              children: categories
                  .map((c) => ChoiceChip(
                        label: Text(c),
                        selected: _category == c,
                        onSelected: (_) => setState(() => _category = c),
                      ))
                  .toList(),
            ),
          ],
        ),
      ),
    );
  }
}

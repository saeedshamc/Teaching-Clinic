// جلسه ۸۹ — Expense Tracker Capstone با Provider
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const ExpenseApp());

enum Category { food, transport, shopping, entertainment, bills, other }

class Transaction {
  final String id;
  final String title;
  final double amount;
  final Category category;
  final DateTime date;
  final String? note;
  Transaction({required this.id, required this.title, required this.amount, required this.category, required this.date, this.note});
}

class ExpenseState extends ChangeNotifier {
  final List<Transaction> _transactions = [
    Transaction(id: '1', title: 'Groceries', amount: 45.50, category: Category.food, date: DateTime.now().subtract(const Duration(days: 1))),
    Transaction(id: '2', title: 'Gas', amount: 30.00, category: Category.transport, date: DateTime.now().subtract(const Duration(days: 2))),
    Transaction(id: '3', title: 'Movie tickets', amount: 25.00, category: Category.entertainment, date: DateTime.now().subtract(const Duration(days: 3))),
    Transaction(id: '4', title: 'Electricity bill', amount: 80.00, category: Category.bills, date: DateTime.now().subtract(const Duration(days: 5))),
  ];
  double _budget = 500.0;
  bool _isDark = false;
  int _nextId = 5;

  List<Transaction> get transactions => List.unmodifiable(_transactions);
  double get budget => _budget;
  bool get isDark => _isDark;

  double get totalSpent => _transactions.fold(0.0, (sum, t) => sum + t.amount);
  double get remainingBudget => _budget - totalSpent;
  double get budgetUsedPercent => _budget == 0 ? 0 : (totalSpent / _budget * 100).clamp(0, 100);

  Map<Category, double> get spendingByCategory {
    final map = <Category, double>{};
    for (final t in _transactions) {
      map[t.category] = (map[t.category] ?? 0) + t.amount;
    }
    return map;
  }

  List<Transaction> get thisMonthTransactions {
    final now = DateTime.now();
    return _transactions.where((t) => t.date.month == now.month && t.date.year == now.year).toList();
  }

  void addTransaction(String title, double amount, Category category, {String? note}) {
    _transactions.add(Transaction(
      id: '${_nextId++}',
      title: title,
      amount: amount,
      category: category,
      date: DateTime.now(),
      note: note,
    ));
    notifyListeners();
  }

  void deleteTransaction(String id) {
    _transactions.removeWhere((t) => t.id == id);
    notifyListeners();
  }

  void setBudget(double budget) {
    _budget = budget;
    notifyListeners();
  }

  void toggleTheme() {
    _isDark = !_isDark;
    notifyListeners();
  }
}

class ExpenseApp extends StatelessWidget {
  const ExpenseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => ExpenseState(),
      child: const _ExpenseApp(),
    );
  }
}

class _ExpenseApp extends StatelessWidget {
  const _ExpenseApp();

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ExpenseState>();
    return MaterialApp(
      title: 'Expense Tracker',
      themeMode: state.isDark ? ThemeMode.dark : ThemeMode.light,
      darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal, brightness: Brightness.dark)),
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _currentIndex = 0;

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ExpenseState>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Expense Tracker'),
        actions: [
          IconButton(
            icon: Icon(state.isDark ? Icons.light_mode : Icons.dark_mode),
            onPressed: state.toggleTheme,
          ),
        ],
      ),
      body: IndexedStack(
        index: _currentIndex,
        children: const [
          _DashboardPage(),
          _TransactionsPage(),
          _SettingsPage(),
        ],
      ),
      floatingActionButton: _currentIndex == 1
          ? FloatingActionButton(
              onPressed: () => _showAddTransaction(context),
              child: const Icon(Icons.add),
            )
          : null,
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (i) => setState(() => _currentIndex = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.dashboard), label: 'Dashboard'),
          NavigationDestination(icon: Icon(Icons.receipt_long), label: 'Transactions'),
          NavigationDestination(icon: Icon(Icons.settings), label: 'Settings'),
        ],
      ),
    );
  }

  void _showAddTransaction(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => const AddTransactionPage()),
    );
  }
}

class _DashboardPage extends StatelessWidget {
  const _DashboardPage();

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ExpenseState>();
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Summary cards
        Row(
          children: [
            Expanded(child: _StatCard('Total Spent', '\$${state.totalSpent.toStringAsFixed(2)}', Icons.money_off, Colors.red)),
            const SizedBox(width: 8),
            Expanded(child: _StatCard('Budget', '\$${state.budget.toStringAsFixed(2)}', Icons.account_balance_wallet, Colors.blue)),
            const SizedBox(width: 8),
            Expanded(child: _StatCard('Remaining', '\$${state.remainingBudget.toStringAsFixed(2)}', Icons.savings, Colors.green)),
          ],
        ),
        const SizedBox(height: 16),

        // Budget progress
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Budget Usage', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                LinearProgressIndicator(
                  value: state.budgetUsedPercent / 100,
                  backgroundColor: Colors.grey[300],
                  valueColor: AlwaysStoppedAnimation(
                    state.budgetUsedPercent > 90 ? Colors.red : Colors.teal,
                  ),
                ),
                const SizedBox(height: 8),
                Text('${state.budgetUsedPercent.toStringAsFixed(0)}% used', style: TextStyle(color: Colors.grey[600])),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),

        // Category breakdown
        const Text('Spending by Category', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        ...state.spendingByCategory.entries.map((entry) {
          final percent = state.totalSpent == 0 ? 0.0 : entry.value / state.totalSpent;
          return _CategoryBar(category: entry.key, amount: entry.value, percent: percent);
        }),
        const SizedBox(height: 16),

        // Recent transactions
        const Text('Recent Transactions', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        ...state.transactions.take(5).map((t) => _TransactionTile(transaction: t)),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;
  final Color color;
  const _StatCard(this.label, this.value, this.icon, this.color);

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            Icon(icon, color: color, size: 24),
            const SizedBox(height: 4),
            Text(value, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            Text(label, style: TextStyle(fontSize: 11, color: Colors.grey[600])),
          ],
        ),
      ),
    );
  }
}

class _CategoryBar extends StatelessWidget {
  final Category category;
  final double amount;
  final double percent;
  const _CategoryBar({required this.category, required this.amount, required this.percent});

  String get _categoryName => category.name[0].toUpperCase() + category.name.substring(1);
  IconData get _categoryIcon => switch (category) {
        Category.food => Icons.restaurant,
        Category.transport => Icons.directions_car,
        Category.shopping => Icons.shopping_bag,
        Category.entertainment => Icons.movie,
        Category.bills => Icons.receipt,
        Category.other => Icons.category,
      };

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          Icon(_categoryIcon, size: 20, color: Colors.grey[600]),
          const SizedBox(width: 8),
          SizedBox(width: 80, child: Text(_categoryName)),
          Expanded(
            child: LinearProgressIndicator(
              value: percent,
              backgroundColor: Colors.grey[200],
              valueColor: const AlwaysStoppedAnimation(Colors.teal),
            ),
          ),
          const SizedBox(width: 8),
          Text('\$${amount.toStringAsFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}

class _TransactionTile extends StatelessWidget {
  final Transaction transaction;
  const _TransactionTile({required this.transaction});

  IconData get _categoryIcon => switch (transaction.category) {
        Category.food => Icons.restaurant,
        Category.transport => Icons.directions_car,
        Category.shopping => Icons.shopping_bag,
        Category.entertainment => Icons.movie,
        Category.bills => Icons.receipt,
        Category.other => Icons.category,
      };

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(_categoryIcon, color: Colors.teal),
        title: Text(transaction.title),
        subtitle: Text('${transaction.category.name} • ${transaction.date.day}/${transaction.date.month}'),
        trailing: Text('\$${transaction.amount.toStringAsFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold)),
        onLongPress: () {
          context.read<ExpenseState>().deleteTransaction(transaction.id);
        },
      ),
    );
  }
}

class _TransactionsPage extends StatefulWidget {
  const _TransactionsPage();

  @override
  State<_TransactionsPage> createState() => _TransactionsPageState();
}

class _TransactionsPageState extends State<_TransactionsPage> {
  String _search = '';
  Category? _filterCategory;

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ExpenseState>();
    final filtered = state.transactions.where((t) {
      final matchesSearch = _search.isEmpty || t.title.toLowerCase().contains(_search.toLowerCase());
      final matchesCategory = _filterCategory == null || t.category == _filterCategory;
      return matchesSearch && matchesCategory;
    }).toList();

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(16),
          child: TextField(
            decoration: const InputDecoration(
              hintText: 'Search transactions...',
              prefixIcon: Icon(Icons.search),
              border: OutlineInputBorder(),
            ),
            onChanged: (v) => setState(() => _search = v),
          ),
        ),
        SizedBox(
          height: 40,
          child: ListView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            children: [
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: const Text('All'),
                  selected: _filterCategory == null,
                  onSelected: (_) => setState(() => _filterCategory = null),
                ),
              ),
              ...Category.values.map((c) => Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(c.name[0].toUpperCase() + c.name.substring(1)),
                  selected: _filterCategory == c,
                  onSelected: (_) => setState(() => _filterCategory = c),
                ),
              )),
            ],
          ),
        ),
        const SizedBox(height: 8),
        Expanded(
          child: filtered.isEmpty
              ? const Center(child: Text('No transactions'))
              : ListView.builder(
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  itemCount: filtered.length,
                  itemBuilder: (context, i) => _TransactionTile(transaction: filtered[i]),
                ),
        ),
      ],
    );
  }
}

class _SettingsPage extends StatelessWidget {
  const _SettingsPage();

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ExpenseState>();
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Budget Settings', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 16),
                Text('Current Budget: \$${state.budget.toStringAsFixed(2)}'),
                const SizedBox(height: 8),
                Slider(
                  value: state.budget,
                  min: 100,
                  max: 2000,
                  divisions: 19,
                  label: '\$${state.budget.toStringAsFixed(0)}',
                  onChanged: (v) => state.setBudget(v),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Card(
          child: ListTile(
            leading: const Icon(Icons.delete_forever),
            title: const Text('Clear All Data'),
            subtitle: const Text('Remove all transactions'),
            onTap: () {
              showDialog(
                context: context,
                builder: (context) => AlertDialog(
                  title: const Text('Clear all data?'),
                  content: const Text('This will delete all transactions.'),
                  actions: [
                    TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
                    FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Clear')),
                  ],
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}

class AddTransactionPage extends StatefulWidget {
  const AddTransactionPage({super.key});

  @override
  State<AddTransactionPage> createState() => _AddTransactionPageState();
}

class _AddTransactionPageState extends State<AddTransactionPage> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _amountController = TextEditingController();
  final _noteController = TextEditingController();
  Category _category = Category.other;

  @override
  void dispose() {
    _titleController.dispose();
    _amountController.dispose();
    _noteController.dispose();
    super.dispose();
  }

  void _save() {
    if (_formKey.currentState!.validate()) {
      _formKey.currentState!.save();
      context.read<ExpenseState>().addTransaction(
        _titleController.text.trim(),
        double.parse(_amountController.text),
        _category,
        note: _noteController.text.trim().isEmpty ? null : _noteController.text.trim(),
      );
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Transaction'),
        actions: [IconButton(icon: const Icon(Icons.check), onPressed: _save)],
      ),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            TextFormField(
              controller: _titleController,
              decoration: const InputDecoration(labelText: 'Title', border: OutlineInputBorder()),
              validator: (v) => (v == null || v.isEmpty) ? 'Required' : null,
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _amountController,
              decoration: const InputDecoration(labelText: 'Amount', border: OutlineInputBorder(), prefixText: '\$ '),
              keyboardType: TextInputType.number,
              validator: (v) {
                if (v == null || v.isEmpty) return 'Required';
                final amount = double.tryParse(v);
                if (amount == null || amount <= 0) return 'Invalid amount';
                return null;
              },
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<Category>(
              initialValue: _category,
              decoration: const InputDecoration(labelText: 'Category', border: OutlineInputBorder()),
              items: Category.values.map((c) => DropdownMenuItem(
                value: c,
                child: Text(c.name[0].toUpperCase() + c.name.substring(1)),
              )).toList(),
              onChanged: (v) => setState(() => _category = v!),
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _noteController,
              decoration: const InputDecoration(labelText: 'Note (optional)', border: OutlineInputBorder()),
              maxLines: 2,
            ),
          ],
        ),
      ),
    );
  }
}

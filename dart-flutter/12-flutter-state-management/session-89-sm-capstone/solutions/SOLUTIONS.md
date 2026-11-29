# پاسخ تمرین‌های جلسه ۸۹

## آسان
```dart
// Add
context.read<ExpenseState>().addTransaction(title, amount, category);

// Delete
context.read<ExpenseState>().deleteTransaction(id);

// Budget
state.setBudget(newBudget);
```

## متوسط
```dart
// Search
onChanged: (v) => setState(() => _search = v),
final filtered = transactions.where((t) =>
  t.title.toLowerCase().contains(_search.toLowerCase())
).toList();

// Filter
ChoiceChip(
  selected: _filterCategory == c,
  onSelected: (_) => setState(() => _filterCategory = c),
)
```

## سخت
```dart
// Edit — add updateTransaction method
void updateTransaction(String id, Transaction updated) {
  final index = _transactions.indexWhere((t) => t.id == id);
  _transactions[index] = updated;
  notifyListeners();
}

// Monthly stats — group by day
Map<int, double> dailyTotals = {};
for (var t in thisMonthTransactions) {
  dailyTotals[t.date.day] = (dailyTotals[t.date.day] ?? 0) + t.amount;
}
```

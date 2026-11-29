# پاسخ تمرین‌های جلسه ۶۳

## آسان
```dart
// Add
Navigator.push(context, MaterialPageRoute(builder: (_) => AddTaskPage()));

// Toggle
setState(() => task.completed = !task.completed);

// Delete
setState(() => tasks.removeAt(index));
```

## متوسط
```dart
// Search
onChanged: (v) => setState(() => _search = v),
final filtered = tasks.where((t) =>
  t.title.toLowerCase().contains(_search.toLowerCase())
).toList();

// Edit
Navigator.push(context, MaterialPageRoute(
  builder: (_) => EditTaskPage(task: task),
));
```

## سخت
```dart
// Reminder — check dueDate
if (task.dueDate.isBefore(DateTime.now().add(Duration(days: 1)))) {
  // show reminder
}

// Statistics — CustomPaint bar chart
class StatsChart extends StatelessWidget {
  final List<Task> tasks;
  // ... CustomPaint for chart
}
```

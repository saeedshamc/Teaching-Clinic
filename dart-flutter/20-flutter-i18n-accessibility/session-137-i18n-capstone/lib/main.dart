import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' hide TextDirection;

void main() => runApp(const TaskManagerApp());

class TaskManagerApp extends StatefulWidget {
  const TaskManagerApp({super.key});

  @override
  State<TaskManagerApp> createState() => _TaskManagerAppState();
}

class _TaskManagerAppState extends State<TaskManagerApp> {
  Locale _locale = const Locale('fa');

  void _toggleLocale() {
    setState(() {
      _locale = _locale.languageCode == 'fa'
          ? const Locale('en')
          : const Locale('fa');
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Task Manager',
      locale: _locale,
      supportedLocales: const [Locale('en'), Locale('fa')],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      theme: ThemeData(colorSchemeSeed: Colors.deepPurple, useMaterial3: true),
      home: Builder(
        builder: (context) {
          final isFa = Localizations.localeOf(context).languageCode == 'fa';
          return Directionality(
            textDirection: isFa ? TextDirection.rtl : TextDirection.ltr,
            child: Scaffold(
              appBar: AppBar(
                title: Text(isFa ? 'مدیریت کارها' : 'Task Manager'),
                actions: [
                  IconButton(
                    icon: const Icon(Icons.language),
                    onPressed: _toggleLocale,
                    tooltip: isFa ? 'English' : 'فارسی',
                  ),
                ],
              ),
              body: TaskListPage(isFa: isFa),
            ),
          );
        },
      ),
    );
  }
}

class Task {
  final String id;
  final String title;
  final bool completed;
  final DateTime createdAt;

  const Task({
    required this.id,
    required this.title,
    this.completed = false,
    required this.createdAt,
  });
}

class TaskListPage extends StatefulWidget {
  final bool isFa;
  const TaskListPage({super.key, required this.isFa});

  @override
  State<TaskListPage> createState() => _TaskListPageState();
}

class _TaskListPageState extends State<TaskListPage> {
  final List<Task> _tasks = [
    Task(id: '1', title: 'Buy groceries', createdAt: DateTime.now()),
    Task(id: '2', title: 'Call dentist', completed: true, createdAt: DateTime.now().subtract(const Duration(days: 1))),
    Task(id: '3', title: 'Read book', createdAt: DateTime.now().subtract(const Duration(days: 2))),
  ];

  void _toggleTask(Task task) {
    setState(() {
      final index = _tasks.indexOf(task);
      _tasks[index] = Task(
        id: task.id,
        title: task.title,
        completed: !task.completed,
        createdAt: task.createdAt,
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    final isFa = widget.isFa;
    return ListView.builder(
      padding: EdgeInsetsDirectional.only(start: 16, end: 16, top: 16),
      itemCount: _tasks.length,
      itemBuilder: (context, i) {
        final task = _tasks[i];
        final dateStr = DateFormat.yMMMd(isFa ? 'fa' : 'en').format(task.createdAt);
        return Semantics(
          label: '${task.title}, ${task.completed ? (isFa ? 'تکمیل شده' : 'completed') : (isFa ? 'ناقص' : 'pending')}, $dateStr',
          child: Card(
            child: ListTile(
              leading: Semantics(
                button: true,
                label: task.completed
                    ? (isFa ? 'علامت‌گذاری به عنوان ناقص' : 'Mark as pending')
                    : (isFa ? 'علامت‌گذاری به عنوان تکمیل شده' : 'Mark as completed'),
                child: Checkbox(
                  value: task.completed,
                  onChanged: (_) => _toggleTask(task),
                ),
              ),
              title: Text(
                task.title,
                style: TextStyle(
                  decoration: task.completed ? TextDecoration.lineThrough : null,
                ),
              ),
              subtitle: Text(dateStr),
              trailing: Semantics(
                button: true,
                label: isFa ? 'حذف' : 'Delete',
                child: IconButton(
                  icon: const Icon(Icons.delete),
                  onPressed: () => setState(() => _tasks.remove(task)),
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

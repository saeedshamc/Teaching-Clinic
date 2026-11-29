import 'package:drift/drift.dart' hide Column;
import 'package:flutter/material.dart';

// Reuses the database defined in lib/app_database.dart
import 'package:session108/app_database.dart';

void main() => runApp(const DriftTaskApp());

class DriftTaskApp extends StatelessWidget {
  const DriftTaskApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
        home: const TaskPage(),
      );
}

class TaskPage extends StatefulWidget {
  const TaskPage({super.key});
  @override
  State<TaskPage> createState() => _TaskPageState();
}

class _TaskPageState extends State<TaskPage> {
  final _db = AppDatabase();
  final _titleCtrl = TextEditingController();
  String _filter = 'all';

  @override
  void dispose() {
    _db.close();
    _titleCtrl.dispose();
    super.dispose();
  }

  Stream<List<Task>> _watch() {
    final query = _db.select(_db.tasks);
    switch (_filter) {
      case 'active':
        query.where((t) => t.completed.equals(false));
      case 'done':
        query.where((t) => t.completed.equals(true));
      case 'high':
        query.where((t) => t.priority.isBiggerThanValue(0));
    }
    query.orderBy([(t) => OrderingTerm.desc(t.createdAt)]);
    return query.watch();
  }

  Future<void> _add() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    await _db.into(_db.tasks).insert(
        TasksCompanion.insert(title: title, priority: const Value(1)));
    _titleCtrl.clear();
  }

  Future<void> _deleteCompleted() async {
    await (_db.delete(_db.tasks)
          ..where((t) => t.completed.equals(true)))
        .go();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Drift Tasks'),
        actions: [
          IconButton(
              icon: const Icon(Icons.delete_sweep),
              onPressed: _deleteCompleted,
              tooltip: 'حذف انجام‌شده‌ها'),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _titleCtrl,
                    decoration: const InputDecoration(
                        hintText: 'وظیفه...', border: OutlineInputBorder()),
                    onSubmitted: (_) => _add(),
                  ),
                ),
                const SizedBox(width: 8),
                FilledButton(onPressed: _add, child: const Text('Add')),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'all', label: Text('همه')),
                ButtonSegment(value: 'active', label: Text('فعال')),
                ButtonSegment(value: 'done', label: Text('انجام‌شده')),
                ButtonSegment(value: 'high', label: Text('مهم')),
              ],
              selected: {_filter},
              onSelectionChanged: (s) => setState(() => _filter = s.first),
            ),
          ),
          Expanded(
            child: StreamBuilder<List<Task>>(
              stream: _watch(),
              builder: (context, snap) {
                if (snap.hasError) {
                  return Center(child: Text('Error: ${snap.error}'));
                }
                final tasks = snap.data ?? [];
                if (tasks.isEmpty) {
                  return const Center(child: Text('وظیفه‌ای نیست'));
                }
                return ListView.builder(
                  itemCount: tasks.length,
                  itemBuilder: (_, i) {
                    final t = tasks[i];
                    return ListTile(
                      leading: Checkbox(
                        value: t.completed,
                        onChanged: (v) async {
                          final taskId = t.id;
                          await (_db.update(_db.tasks)
                                ..where((row) => row.id.equals(taskId)))
                              .write(TasksCompanion(
                                  completed: Value(v ?? false)));
                        },
                      ),
                      title: Text(t.title,
                          style: TextStyle(
                              decoration: t.completed
                                  ? TextDecoration.lineThrough
                                  : null)),
                      subtitle: Text('p${t.priority} — ${t.createdAt}'),
                      trailing: IconButton(
                        icon: const Icon(Icons.delete, color: Colors.red),
                        onPressed: () async {
                          final taskId = t.id;
                          await (_db.delete(_db.tasks)
                                ..where((row) => row.id.equals(taskId)))
                              .go();
                        },
                      ),
                    );
                  },
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

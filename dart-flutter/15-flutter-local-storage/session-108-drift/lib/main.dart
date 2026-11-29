import 'package:drift/drift.dart' hide Column;
import 'package:flutter/material.dart';

import 'app_database.dart';

void main() => runApp(const DriftApp());

class DriftApp extends StatelessWidget {
  const DriftApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const TasksPage(),
      );
}

class TasksPage extends StatefulWidget {
  const TasksPage({super.key});
  @override
  State<TasksPage> createState() => _TasksPageState();
}

class _TasksPageState extends State<TasksPage> {
  final _db = AppDatabase();
  final _titleCtrl = TextEditingController();

  @override
  void dispose() {
    _db.close();
    _titleCtrl.dispose();
    super.dispose();
  }

  Future<void> _add() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    await _db.into(_db.tasks).insert(
          TasksCompanion.insert(title: title),
        );
    _titleCtrl.clear();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Drift Tasks')),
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
                        hintText: 'وظیفه جدید...',
                        border: OutlineInputBorder()),
                    onSubmitted: (_) => _add(),
                  ),
                ),
                const SizedBox(width: 8),
                FilledButton(onPressed: _add, child: const Text('Add')),
              ],
            ),
          ),
          Expanded(
            child: StreamBuilder<List<Task>>(
              stream: _db.select(_db.tasks).watch(),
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
                      subtitle: Text(t.createdAt.toString()),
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

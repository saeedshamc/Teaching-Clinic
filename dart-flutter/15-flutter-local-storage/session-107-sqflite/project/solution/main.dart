import 'package:flutter/material.dart';
import 'package:path/path.dart' as p;
import 'package:sqflite/sqflite.dart';

class DatabaseHelper {
  static Database? _db;
  static Future<Database> get db async {
    _db ??= await _open();
    return _db!;
  }

  static Future<Database> _open() async {
    final dir = await getDatabasesPath();
    final file = p.join(dir, 'tasks.db');
    return openDatabase(
      file,
      version: 1,
      onCreate: (db, v) async {
        await db.execute('''
          CREATE TABLE tasks(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            completed INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL
          )
        ''');
      },
    );
  }
}

class Task {
  final int id;
  final String title;
  final String? description;
  final bool completed;
  final int createdAt;
  const Task(
      {required this.id,
      required this.title,
      this.description,
      required this.completed,
      required this.createdAt});

  factory Task.fromRow(Map<String, dynamic> row) => Task(
      id: row['id'] as int,
      title: row['title'] as String,
      description: row['description'] as String?,
      completed: (row['completed'] as int) == 1,
      createdAt: row['created_at'] as int);

  Map<String, dynamic> toRow() => {
        'title': title,
        'description': description,
        'completed': completed ? 1 : 0,
        'created_at': createdAt,
      };
}

class TaskRepository {
  Future<List<Task>> all({String? filter}) async {
    final db = await DatabaseHelper.db;
    String? where;
    List<dynamic>? args;
    switch (filter) {
      case 'active':
        where = 'completed = 0';
      case 'done':
        where = 'completed = 1';
      default:
        where = null;
    }
    final rows =
        await db.query('tasks', where: where, whereArgs: args, orderBy: 'created_at DESC');
    return rows.map(Task.fromRow).toList();
  }

  Future<int> add(String title, String? description) async {
    final db = await DatabaseHelper.db;
    return db.insert('tasks', {
      'title': title,
      'description': description,
      'completed': 0,
      'created_at': DateTime.now().millisecondsSinceEpoch,
    });
  }

  Future<int> toggle(int id, bool completed) async {
    final db = await DatabaseHelper.db;
    return db.update('tasks', {'completed': completed ? 1 : 0},
        where: 'id = ?', whereArgs: [id]);
  }

  Future<int> delete(int id) async {
    final db = await DatabaseHelper.db;
    return db.delete('tasks', where: 'id = ?', whereArgs: [id]);
  }

  Future<List<Task>> search(String q) async {
    final db = await DatabaseHelper.db;
    final rows = await db.query('tasks',
        where: 'title LIKE ?', whereArgs: ['%$q%'], orderBy: 'created_at DESC');
    return rows.map(Task.fromRow).toList();
  }
}

void main() => runApp(const TaskApp());

class TaskApp extends StatelessWidget {
  const TaskApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
        home: const TaskPage(),
      );
}

class TaskPage extends StatefulWidget {
  const TaskPage({super.key});
  @override
  State<TaskPage> createState() => _TaskPageState();
}

class _TaskPageState extends State<TaskPage> {
  final _repo = TaskRepository();
  final _searchCtrl = TextEditingController();
  List<Task> _tasks = [];
  String _filter = 'all';
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() => _loading = true);
    final tasks = _searchCtrl.text.isNotEmpty
        ? await _repo.search(_searchCtrl.text)
        : await _repo.all(filter: _filter == 'all' ? null : _filter);
    if (mounted) {
      setState(() {
        _tasks = tasks;
        _loading = false;
      });
    }
  }

  Future<void> _add() async {
    final titleCtrl = TextEditingController();
    final descCtrl = TextEditingController();
    final result = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('وظیفهٔ جدید'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
                controller: titleCtrl,
                decoration: const InputDecoration(labelText: 'عنوان')),
            TextField(
                controller: descCtrl,
                decoration: const InputDecoration(labelText: 'توضیح')),
          ],
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Cancel')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Save')),
        ],
      ),
    );
    if (result == true && titleCtrl.text.isNotEmpty) {
      await _repo.add(titleCtrl.text, descCtrl.text.isEmpty ? null : descCtrl.text);
      _load();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Tasks')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: TextField(
              controller: _searchCtrl,
              decoration: const InputDecoration(
                hintText: 'جستجو...',
                prefixIcon: Icon(Icons.search),
                border: OutlineInputBorder(),
              ),
              onChanged: (_) => _load(),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'all', label: Text('همه')),
                ButtonSegment(value: 'active', label: Text('فعال')),
                ButtonSegment(value: 'done', label: Text('انجام‌شده')),
              ],
              selected: {_filter},
              onSelectionChanged: (s) {
                _filter = s.first;
                _load();
              },
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : _tasks.isEmpty
                    ? const Center(child: Text('وظیفه‌ای نیست'))
                    : ListView.builder(
                        itemCount: _tasks.length,
                        itemBuilder: (_, i) {
                          final t = _tasks[i];
                          return ListTile(
                            leading: Checkbox(
                              value: t.completed,
                              onChanged: (v) async {
                                await _repo.toggle(t.id, v ?? false);
                                _load();
                              },
                            ),
                            title: Text(t.title,
                                style: TextStyle(
                                    decoration: t.completed
                                        ? TextDecoration.lineThrough
                                        : null)),
                            subtitle: t.description != null
                                ? Text(t.description!)
                                : null,
                            trailing: IconButton(
                              icon: const Icon(Icons.delete, color: Colors.red),
                              onPressed: () async {
                                await _repo.delete(t.id);
                                _load();
                              },
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _add,
        child: const Icon(Icons.add),
      ),
    );
  }
}

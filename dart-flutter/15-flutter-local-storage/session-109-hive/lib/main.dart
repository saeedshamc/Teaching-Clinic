import 'package:flutter/material.dart';
import 'package:hive_flutter/hive_flutter.dart';

class Note {
  final String id;
  final String title;
  final String body;
  final DateTime createdAt;
  bool pinned;

  Note({
    required this.id,
    required this.title,
    required this.body,
    required this.createdAt,
    this.pinned = false,
  });
}

class NoteAdapter extends TypeAdapter<Note> {
  @override
  final int typeId = 0;

  @override
  Note read(BinaryReader reader) {
    return Note(
      id: reader.readString(),
      title: reader.readString(),
      body: reader.readString(),
      createdAt: DateTime.parse(reader.readString()),
      pinned: reader.readBool(),
    );
  }

  @override
  void write(BinaryWriter writer, Note obj) {
    writer.writeString(obj.id);
    writer.writeString(obj.title);
    writer.writeString(obj.body);
    writer.writeString(obj.createdAt.toIso8601String());
    writer.writeBool(obj.pinned);
  }
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  Hive.registerAdapter(NoteAdapter());
  await Hive.openBox<Note>('notes');
  runApp(const HiveApp());
}

class HiveApp extends StatelessWidget {
  const HiveApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.orange, useMaterial3: true),
        home: const NotesPage(),
      );
}

class NotesPage extends StatefulWidget {
  const NotesPage({super.key});
  @override
  State<NotesPage> createState() => _NotesPageState();
}

class _NotesPageState extends State<NotesPage> {
  late final Box<Note> _box = Hive.box<Note>('notes');
  final _searchCtrl = TextEditingController();
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  List<Note> get _filtered {
    final notes = _box.values.toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    if (_query.isEmpty) return notes;
    return notes
        .where((n) =>
            n.title.toLowerCase().contains(_query.toLowerCase()) ||
            n.body.toLowerCase().contains(_query.toLowerCase()))
        .toList();
  }

  Future<void> _add() async {
    final titleCtrl = TextEditingController();
    final bodyCtrl = TextEditingController();
    final result = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('یادداشت جدید'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
                controller: titleCtrl,
                decoration: const InputDecoration(labelText: 'عنوان')),
            TextField(
                controller: bodyCtrl,
                decoration: const InputDecoration(labelText: 'متن'),
                maxLines: 3),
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
      final note = Note(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        title: titleCtrl.text,
        body: bodyCtrl.text,
        createdAt: DateTime.now(),
      );
      await _box.put(note.id, note);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Hive Notes')),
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
              onChanged: (v) => setState(() => _query = v),
            ),
          ),
          Expanded(
            child: ValueListenableBuilder(
              valueListenable: _box.listenable(),
              builder: (context, _, _) {
                final notes = _filtered;
                if (notes.isEmpty) {
                  return const Center(child: Text('یادداشتی نیست'));
                }
                return ListView.builder(
                  itemCount: notes.length,
                  itemBuilder: (_, i) {
                    final n = notes[i];
                    return ListTile(
                      leading: Icon(
                        n.pinned ? Icons.push_pin : Icons.note,
                        color: n.pinned ? Colors.orange : Colors.grey,
                      ),
                      title: Text(n.title),
                      subtitle: Text(n.body,
                          maxLines: 1, overflow: TextOverflow.ellipsis),
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          IconButton(
                            icon: Icon(
                              n.pinned ? Icons.push_pin : Icons.push_pin_outlined,
                            ),
                            onPressed: () async {
                              n.pinned = !n.pinned;
                              await _box.put(n.id, n);
                            },
                          ),
                          IconButton(
                            icon: const Icon(Icons.delete, color: Colors.red),
                            onPressed: () => _box.delete(n.id),
                          ),
                        ],
                      ),
                    );
                  },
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

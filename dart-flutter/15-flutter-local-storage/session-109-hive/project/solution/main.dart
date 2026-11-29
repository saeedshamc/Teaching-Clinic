import 'package:flutter/material.dart';
import 'package:hive_flutter/hive_flutter.dart';

class Note {
  final String id;
  final String title;
  final String body;
  final List<String> tags;
  bool pinned;
  final DateTime createdAt;

  Note({
    required this.id,
    required this.title,
    required this.body,
    this.tags = const [],
    this.pinned = false,
    required this.createdAt,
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
      tags: reader.readStringList(),
      pinned: reader.readBool(),
      createdAt: DateTime.parse(reader.readString()),
    );
  }

  @override
  void write(BinaryWriter writer, Note obj) {
    writer.writeString(obj.id);
    writer.writeString(obj.title);
    writer.writeString(obj.body);
    writer.writeStringList(obj.tags);
    writer.writeBool(obj.pinned);
    writer.writeString(obj.createdAt.toIso8601String());
  }
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  Hive.registerAdapter(NoteAdapter());
  await Hive.openBox<Note>('notes');
  runApp(const NoteApp());
}

class NoteApp extends StatelessWidget {
  const NoteApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.deepOrange, useMaterial3: true),
        home: const NotePage(),
      );
}

class NotePage extends StatefulWidget {
  const NotePage({super.key});
  @override
  State<NotePage> createState() => _NotePageState();
}

class _NotePageState extends State<NotePage> {
  late final Box<Note> _box = Hive.box<Note>('notes');
  final _searchCtrl = TextEditingController();
  String _query = '';
  String _filter = 'all';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  List<Note> get _filtered {
    var notes = _box.values.toList();
    if (_filter == 'pinned') {
      notes = notes.where((n) => n.pinned).toList();
    } else if (_filter == 'unpinned') {
      notes = notes.where((n) => !n.pinned).toList();
    }
    if (_query.isNotEmpty) {
      final q = _query.toLowerCase();
      notes = notes
          .where((n) =>
              n.title.toLowerCase().contains(q) ||
              n.body.toLowerCase().contains(q) ||
              n.tags.any((t) => t.toLowerCase().contains(q)))
          .toList();
    }
    notes.sort((a, b) {
      if (a.pinned != b.pinned) return a.pinned ? -1 : 1;
      return b.createdAt.compareTo(a.createdAt);
    });
    return notes;
  }

  Future<void> _add() async {
    final titleCtrl = TextEditingController();
    final bodyCtrl = TextEditingController();
    final tagCtrl = TextEditingController();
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
            TextField(
                controller: tagCtrl,
                decoration: const InputDecoration(
                    labelText: 'تگ‌ها (با کاما جدا کنید)')),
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
      final tags = tagCtrl.text
          .split(',')
          .map((t) => t.trim())
          .where((t) => t.isNotEmpty)
          .toList();
      await _box.put(
        DateTime.now().millisecondsSinceEpoch.toString(),
        Note(
          id: DateTime.now().millisecondsSinceEpoch.toString(),
          title: titleCtrl.text,
          body: bodyCtrl.text,
          tags: tags,
          createdAt: DateTime.now(),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Note Manager'),
        actions: [
          IconButton(
              icon: const Icon(Icons.delete_sweep),
              onPressed: () => _box.clear()),
        ],
      ),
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
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'all', label: Text('همه')),
                ButtonSegment(value: 'pinned', label: Text('Pin')),
                ButtonSegment(value: 'unpinned', label: Text('بدون Pin')),
              ],
              selected: {_filter},
              onSelectionChanged: (s) => setState(() => _filter = s.first),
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
                    return Card(
                      margin: const EdgeInsets.symmetric(
                          horizontal: 12, vertical: 4),
                      child: ListTile(
                        leading: Icon(
                          n.pinned ? Icons.push_pin : Icons.note,
                          color: n.pinned ? Colors.orange : Colors.grey,
                        ),
                        title: Text(n.title),
                        subtitle: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(n.body,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis),
                            if (n.tags.isNotEmpty)
                              Wrap(
                                spacing: 4,
                                children: n.tags
                                    .map((t) => Chip(
                                        label: Text(t, style: const TextStyle(fontSize: 10)),
                                        visualDensity: VisualDensity.compact))
                                    .toList(),
                              ),
                          ],
                        ),
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            IconButton(
                              icon: Icon(n.pinned
                                  ? Icons.push_pin
                                  : Icons.push_pin_outlined),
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

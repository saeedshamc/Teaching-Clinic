import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Supabase.initialize(
    url: 'https://YOUR_PROJECT.supabase.co',
    publishableKey: 'YOUR_PUBLISHABLE_KEY',
  );
  runApp(const NotesApp());
}

class NotesApp extends StatelessWidget {
  const NotesApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.amber, useMaterial3: true),
        home: const NotesPage(),
      );
}

class NotesPage extends StatefulWidget {
  const NotesPage({super.key});
  @override
  State<NotesPage> createState() => _NotesPageState();
}

class _NotesPageState extends State<NotesPage> {
  final _supabase = Supabase.instance.client;
  final _titleCtrl = TextEditingController();
  final _contentCtrl = TextEditingController();

  List<Map<String, dynamic>> _notes = [];
  RealtimeChannel? _channel;

  @override
  void initState() {
    super.initState();
    _loadNotes();
    _subscribe();
    _supabase.auth.onAuthStateChange.listen((_) => _loadNotes());
  }

  @override
  void dispose() {
    _channel?.unsubscribe();
    super.dispose();
  }

  void _subscribe() {
    _channel = _supabase
        .channel('notes')
        .onPostgresChanges(
          event: PostgresChangeEvent.all,
          schema: 'public',
          table: 'notes',
          callback: (_) => _loadNotes(),
        )
        .subscribe();
  }

  Future<void> _loadNotes() async {
    final userId = _supabase.auth.currentUser?.id;
    if (userId == null) {
      setState(() => _notes = []);
      return;
    }
    try {
      final data = await _supabase
          .from('notes')
          .select()
          .eq('user_id', userId)
          .order('created_at', ascending: false);
      if (mounted) setState(() => _notes = List.from(data));
    } catch (_) {}
  }

  Future<void> _addNote() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    final userId = _supabase.auth.currentUser?.id;
    if (userId == null) return;
    try {
      await _supabase.from('notes').insert({
        'user_id': userId,
        'title': title,
        'content': _contentCtrl.text.trim(),
      });
      _titleCtrl.clear();
      _contentCtrl.clear();
      _loadNotes();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Error: $e')));
      }
    }
  }

  Future<void> _deleteNote(Map<String, dynamic> note) async {
    try {
      await _supabase.from('notes').delete().eq('id', note['id']);
    } catch (_) {}
  }

  void _showAddDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('New Note'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
                controller: _titleCtrl,
                decoration: const InputDecoration(labelText: 'Title')),
            TextField(
                controller: _contentCtrl,
                decoration: const InputDecoration(labelText: 'Content'),
                maxLines: 3),
          ],
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx),
              child: const Text('Cancel')),
          FilledButton(
              onPressed: () {
                Navigator.pop(ctx);
                _addNote();
              },
              child: const Text('Save')),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final isLoggedIn = _supabase.auth.currentUser != null;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Notes'),
        actions: [
          if (isLoggedIn)
            IconButton(
              icon: const Icon(Icons.logout),
              onPressed: () => _supabase.auth.signOut(),
            ),
        ],
      ),
      floatingActionButton: isLoggedIn
          ? FloatingActionButton(
              onPressed: _showAddDialog,
              child: const Icon(Icons.add),
            )
          : null,
      body: !isLoggedIn
          ? const Center(child: Text('Please sign in'))
          : _notes.isEmpty
              ? const Center(child: Text('No notes yet'))
              : ListView.builder(
                  itemCount: _notes.length,
                  itemBuilder: (context, i) {
                    final note = _notes[i];
                    return Dismissible(
                      key: Key(note['id'].toString()),
                      direction: DismissDirection.endToStart,
                      onDismissed: (_) => _deleteNote(note),
                      background: Container(
                        color: Colors.red,
                        alignment: Alignment.centerRight,
                        padding: const EdgeInsets.only(right: 16),
                        child: const Icon(Icons.delete, color: Colors.white),
                      ),
                      child: ListTile(
                        title: Text(note['title'] as String),
                        subtitle: Text(
                            (note['content'] as String?) ?? ''),
                        trailing: Text(
                          (note['created_at'] as String? ?? '')
                              .substring(0, 10),
                          style: const TextStyle(fontSize: 11),
                        ),
                      ),
                    );
                  },
                ),
    );
  }
}

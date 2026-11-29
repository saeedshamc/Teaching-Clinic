import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';

class Note {
  final String id;
  final String title;
  final String body;
  final String userId;
  final DateTime createdAt;

  const Note({
    required this.id,
    required this.title,
    required this.body,
    required this.userId,
    required this.createdAt,
  });

  factory Note.fromDoc(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return Note(
      id: doc.id,
      title: data['title'] as String? ?? '',
      body: data['body'] as String? ?? '',
      userId: data['userId'] as String? ?? '',
      createdAt: (data['createdAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
    );
  }

  Map<String, dynamic> toMap() => {
        'title': title,
        'body': body,
        'userId': userId,
        'createdAt': Timestamp.fromDate(createdAt),
      };
}

void main() => runApp(const FirestoreApp());

class FirestoreApp extends StatelessWidget {
  const FirestoreApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
        home: const NotesPage(),
      );
}

class NotesPage extends StatefulWidget {
  const NotesPage({super.key});
  @override
  State<NotesPage> createState() => _NotesPageState();
}

class _NotesPageState extends State<NotesPage> {
  final _db = FirebaseFirestore.instance;
  final _searchCtrl = TextEditingController();
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Stream<QuerySnapshot> _notesStream() {
    final user = FirebaseAuth.instance.currentUser;
    if (user == null) return const Stream.empty();

    Query<Map<String, dynamic>> query = _db
        .collection('notes')
        .where('userId', isEqualTo: user.uid)
        .orderBy('createdAt', descending: true);

    if (_query.isNotEmpty) {
      // Firestore doesn't support contains — use prefix search or fetch all and filter client-side
      // For demo, we fetch all and filter in memory
    }
    return query.snapshots();
  }

  Future<void> _add() async {
    final user = FirebaseAuth.instance.currentUser;
    if (user == null) return;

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
        id: '',
        title: titleCtrl.text,
        body: bodyCtrl.text,
        userId: user.uid,
        createdAt: DateTime.now(),
      );
      await _db.collection('notes').add(note.toMap());
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Firestore Notes')),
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
            child: StreamBuilder<QuerySnapshot>(
              stream: _notesStream(),
              builder: (context, snap) {
                if (snap.hasError) {
                  return Center(child: Text('Error: ${snap.error}'));
                }
                if (!snap.hasData) {
                  return const Center(child: CircularProgressIndicator());
                }
                var docs = snap.data!.docs;
                // client-side search filter
                if (_query.isNotEmpty) {
                  final q = _query.toLowerCase();
                  docs = docs.where((d) {
                    final data = d.data() as Map<String, dynamic>;
                    return (data['title'] as String? ?? '')
                            .toLowerCase()
                            .contains(q) ||
                        (data['body'] as String? ?? '')
                            .toLowerCase()
                            .contains(q);
                  }).toList();
                }
                if (docs.isEmpty) {
                  return const Center(child: Text('یادداشتی نیست'));
                }
                return ListView.builder(
                  itemCount: docs.length,
                  itemBuilder: (_, i) {
                    final note = Note.fromDoc(docs[i]);
                    return ListTile(
                      leading: const Icon(Icons.note),
                      title: Text(note.title),
                      subtitle: Text(note.body,
                          maxLines: 1, overflow: TextOverflow.ellipsis),
                      trailing: IconButton(
                        icon: const Icon(Icons.delete, color: Colors.red),
                        onPressed: () => _db
                            .collection('notes')
                            .doc(note.id)
                            .delete(),
                      ),
                    );
                  },
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingButton(onPressed: _add),
    );
  }
}

// Wrapper to avoid name clash with Flutter's FloatingActionButton
class FloatingButton extends StatelessWidget {
  final VoidCallback onPressed;
  const FloatingButton({super.key, required this.onPressed});
  @override
  Widget build(BuildContext context) => FloatingActionButton(
        onPressed: onPressed,
        child: const Icon(Icons.add),
      );
}

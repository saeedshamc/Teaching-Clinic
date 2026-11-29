// جلسه ۹۲ — Repository Pattern
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const RepoApp());

// ==================== DOMAIN ====================

class Note {
  final String id;
  final String title;
  final String content;
  final DateTime updatedAt;
  Note({required this.id, required this.title, required this.content, required this.updatedAt});
}

// Repository interface — domain contract
abstract class NoteRepository {
  Future<List<Note>> getNotes();
  Future<Note> getNote(String id);
  Future<void> createNote(Note note);
  Future<void> updateNote(Note note);
  Future<void> deleteNote(String id);
}

// ==================== DATA — DTOs ====================

class NoteDto {
  final String id;
  final String title;
  final String content;
  final String updatedAt;

  NoteDto({required this.id, required this.title, required this.content, required this.updatedAt});

  factory NoteDto.fromJson(Map<String, dynamic> json) {
    return NoteDto(
      id: json['id'],
      title: json['title'],
      content: json['content'],
      updatedAt: json['updated_at'],
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'content': content,
        'updated_at': updatedAt,
      };

  Note toEntity() => Note(
        id: id,
        title: title,
        content: content,
        updatedAt: DateTime.parse(updatedAt),
      );
}

// ==================== DATA — Sources ====================

// Remote data source (simulated API)
class RemoteNoteDataSource {
  final Map<String, NoteDto> _db = {};
  bool _isOnline = true;

  void setOnline(bool online) => _isOnline = online;

  Future<List<NoteDto>> getNotes() async {
    await Future.delayed(const Duration(milliseconds: 800));
    if (!_isOnline) throw Exception('No internet connection');
    return _db.values.toList();
  }

  Future<NoteDto> getNote(String id) async {
    await Future.delayed(const Duration(milliseconds: 500));
    if (!_isOnline) throw Exception('No internet connection');
    final note = _db[id];
    if (note == null) throw Exception('Note not found');
    return note;
  }

  Future<void> createNote(NoteDto note) async {
    await Future.delayed(const Duration(milliseconds: 300));
    if (!_isOnline) throw Exception('No internet connection');
    _db[note.id] = note;
  }

  Future<void> updateNote(NoteDto note) async {
    await Future.delayed(const Duration(milliseconds: 300));
    if (!_isOnline) throw Exception('No internet connection');
    _db[note.id] = note;
  }

  Future<void> deleteNote(String id) async {
    await Future.delayed(const Duration(milliseconds: 300));
    if (!_isOnline) throw Exception('No internet connection');
    _db.remove(id);
  }
}

// Local data source (cache)
class LocalNoteDataSource {
  final Map<String, NoteDto> _cache = {};

  Future<List<NoteDto>> getCachedNotes() async {
    await Future.delayed(const Duration(milliseconds: 100));
    return _cache.values.toList();
  }

  Future<NoteDto?> getCachedNote(String id) async {
    await Future.delayed(const Duration(milliseconds: 50));
    return _cache[id];
  }

  Future<void> cacheNotes(List<NoteDto> notes) async {
    _cache.clear();
    for (final note in notes) {
      _cache[note.id] = note;
    }
  }

  Future<void> cacheNote(NoteDto note) async {
    _cache[note.id] = note;
  }

  Future<void> removeFromCache(String id) async {
    _cache.remove(id);
  }
}

// ==================== REPOSITORY IMPL ====================

class NoteRepositoryImpl implements NoteRepository {
  final RemoteNoteDataSource remote;
  final LocalNoteDataSource local;

  NoteRepositoryImpl(this.remote, this.local);

  @override
  Future<List<Note>> getNotes() async {
    try {
      final remoteNotes = await remote.getNotes();
      await local.cacheNotes(remoteNotes);
      return remoteNotes.map((dto) => dto.toEntity()).toList();
    } catch (e) {
      // Offline fallback
      final cachedNotes = await local.getCachedNotes();
      return cachedNotes.map((dto) => dto.toEntity()).toList();
    }
  }

  @override
  Future<Note> getNote(String id) async {
    try {
      final note = await remote.getNote(id);
      await local.cacheNote(note);
      return note.toEntity();
    } catch (e) {
      final cached = await local.getCachedNote(id);
      if (cached != null) return cached.toEntity();
      rethrow;
    }
  }

  @override
  Future<void> createNote(Note note) async {
    final dto = NoteDto(
      id: note.id,
      title: note.title,
      content: note.content,
      updatedAt: note.updatedAt.toIso8601String(),
    );
    await remote.createNote(dto);
    await local.cacheNote(dto);
  }

  @override
  Future<void> updateNote(Note note) async {
    final dto = NoteDto(
      id: note.id,
      title: note.title,
      content: note.content,
      updatedAt: note.updatedAt.toIso8601String(),
    );
    await remote.updateNote(dto);
    await local.cacheNote(dto);
  }

  @override
  Future<void> deleteNote(String id) async {
    await remote.deleteNote(id);
    await local.removeFromCache(id);
  }
}

// ==================== VIEWMODEL ====================

class NoteListViewModel extends ChangeNotifier {
  final NoteRepository _repository;
  List<Note> _notes = [];
  bool _isLoading = false;
  String? _error;
  bool _isOffline = false;

  NoteListViewModel(this._repository);

  List<Note> get notes => _notes;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isOffline => _isOffline;

  Future<void> loadNotes() async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _notes = await _repository.getNotes();
      _isOffline = false;
    } catch (e) {
      _error = e.toString();
      _isOffline = true;
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> addNote(String title, String content) async {
    final note = Note(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      title: title,
      content: content,
      updatedAt: DateTime.now(),
    );
    await _repository.createNote(note);
    await loadNotes();
  }

  Future<void> deleteNote(String id) async {
    await _repository.deleteNote(id);
    await loadNotes();
  }
}

// ==================== VIEW ====================

class RepoApp extends StatelessWidget {
  const RepoApp({super.key});

  @override
  Widget build(BuildContext context) {
    // DI — wire up repository
    final remote = RemoteNoteDataSource();
    final local = LocalNoteDataSource();
    final repository = NoteRepositoryImpl(remote, local);

    return ChangeNotifierProvider(
      create: (_) => NoteListViewModel(repository),
      child: MaterialApp(
        title: 'Repository Pattern',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green), useMaterial3: true),
        home: const NoteListView(),
      ),
    );
  }
}

class NoteListView extends StatefulWidget {
  const NoteListView({super.key});

  @override
  State<NoteListView> createState() => _NoteListViewState();
}

class _NoteListViewState extends State<NoteListView> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<NoteListViewModel>().loadNotes();
    });
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<NoteListViewModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Notes'),
        actions: [
          if (vm.isOffline)
            const Padding(
              padding: EdgeInsets.only(right: 16),
              child: Icon(Icons.cloud_off, color: Colors.orange),
            ),
        ],
      ),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : vm.notes.isEmpty
              ? const Center(child: Text('No notes yet'))
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: vm.notes.length,
                  itemBuilder: (context, i) {
                    final note = vm.notes[i];
                    return Card(
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        title: Text(note.title),
                        subtitle: Text(note.content, maxLines: 2, overflow: TextOverflow.ellipsis),
                        trailing: IconButton(
                          icon: const Icon(Icons.delete, color: Colors.red),
                          onPressed: () => vm.deleteNote(note.id),
                        ),
                      ),
                    );
                  },
                ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showAddNote(context),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showAddNote(BuildContext context) {
    final titleController = TextEditingController();
    final contentController = TextEditingController();
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('New Note'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(controller: titleController, decoration: const InputDecoration(labelText: 'Title')),
            TextField(controller: contentController, decoration: const InputDecoration(labelText: 'Content'), maxLines: 3),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(
            onPressed: () {
              if (titleController.text.isNotEmpty) {
                context.read<NoteListViewModel>().addNote(titleController.text, contentController.text);
                Navigator.pop(context);
              }
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}

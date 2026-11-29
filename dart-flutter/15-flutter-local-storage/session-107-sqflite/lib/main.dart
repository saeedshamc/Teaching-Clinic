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
    final file = p.join(dir, 'contacts.db');
    return openDatabase(
      file,
      version: 1,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE contacts(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT
          )
        ''');
      },
    );
  }
}

class Contact {
  final int id;
  final String name;
  final String phone;
  final String? email;
  const Contact({required this.id, required this.name, required this.phone, this.email});

  factory Contact.fromRow(Map<String, dynamic> row) => Contact(
        id: row['id'] as int,
        name: row['name'] as String,
        phone: row['phone'] as String,
        email: row['email'] as String?,
      );
}

class ContactRepository {
  Future<List<Contact>> all() async {
    final db = await DatabaseHelper.db;
    final rows = await db.query('contacts', orderBy: 'name ASC');
    return rows.map(Contact.fromRow).toList();
  }

  Future<int> add(String name, String phone, String? email) async {
    final db = await DatabaseHelper.db;
    return db.insert('contacts', {
      'name': name,
      'phone': phone,
      'email': email,
    });
  }

  Future<int> delete(int id) async {
    final db = await DatabaseHelper.db;
    return db.delete('contacts', where: 'id = ?', whereArgs: [id]);
  }

  Future<List<Contact>> search(String query) async {
    final db = await DatabaseHelper.db;
    final rows = await db.query('contacts',
        where: 'name LIKE ? OR phone LIKE ?',
        whereArgs: ['%$query%', '%$query%'],
        orderBy: 'name ASC');
    return rows.map(Contact.fromRow).toList();
  }
}

void main() => runApp(const ContactsApp());

class ContactsApp extends StatelessWidget {
  const ContactsApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
        home: const ContactsPage(),
      );
}

class ContactsPage extends StatefulWidget {
  const ContactsPage({super.key});
  @override
  State<ContactsPage> createState() => _ContactsPageState();
}

class _ContactsPageState extends State<ContactsPage> {
  final _repo = ContactRepository();
  final _searchCtrl = TextEditingController();
  List<Contact> _contacts = [];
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
    final contacts = await _repo.all();
    if (mounted) {
      setState(() {
        _contacts = contacts;
        _loading = false;
      });
    }
  }

  Future<void> _search(String q) async {
    if (q.isEmpty) return _load();
    final contacts = await _repo.search(q);
    if (mounted) setState(() => _contacts = contacts);
  }

  Future<void> _add() async {
    final nameCtrl = TextEditingController();
    final phoneCtrl = TextEditingController();
    final result = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('مخاطب جدید'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(controller: nameCtrl, decoration: const InputDecoration(labelText: 'نام')),
            TextField(controller: phoneCtrl, decoration: const InputDecoration(labelText: 'تلفن'), keyboardType: TextInputType.phone),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Cancel')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Save')),
        ],
      ),
    );
    if (result == true && nameCtrl.text.isNotEmpty && phoneCtrl.text.isNotEmpty) {
      await _repo.add(nameCtrl.text, phoneCtrl.text, null);
      _load();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Contacts')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: TextField(
              controller: _searchCtrl,
              decoration: InputDecoration(
                hintText: 'جستجو...',
                prefixIcon: const Icon(Icons.search),
                border: const OutlineInputBorder(),
                suffixIcon: _searchCtrl.text.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          _searchCtrl.clear();
                          _load();
                        })
                    : null,
              ),
              onChanged: _search,
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : _contacts.isEmpty
                    ? const Center(child: Text('مخاطبی نیست'))
                    : ListView.builder(
                        itemCount: _contacts.length,
                        itemBuilder: (_, i) {
                          final c = _contacts[i];
                          return ListTile(
                            leading: CircleAvatar(child: Text(c.name[0])),
                            title: Text(c.name),
                            subtitle: Text(c.phone),
                            trailing: IconButton(
                              icon: const Icon(Icons.delete, color: Colors.red),
                              onPressed: () async {
                                await _repo.delete(c.id);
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

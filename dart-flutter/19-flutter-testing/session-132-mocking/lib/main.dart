import 'package:flutter/material.dart';

void main() => runApp(const MockingApp());

/// Abstract repository for mocking demo
abstract class UserRepository {
  Future<User> getUser(int id);
  Future<List<User>> getUsers();
  Future<void> saveUser(User user);
}

/// Simple user model
class User {
  final int id;
  final String name;
  final String email;

  const User({required this.id, required this.name, required this.email});
}

/// Service that uses repository
class UserService {
  final UserRepository _repo;

  UserService(this._repo);

  Future<User> getUser(int id) => _repo.getUser(id);
  Future<List<User>> getUsers() => _repo.getUsers();
  Future<void> saveUser(User user) => _repo.saveUser(user);
}

/// In-memory implementation for demo
class MemoryUserRepository implements UserRepository {
  final Map<int, User> _users = {};

  @override
  Future<User> getUser(int id) async {
    final user = _users[id];
    if (user == null) throw Exception('User not found');
    return user;
  }

  @override
  Future<List<User>> getUsers() async => _users.values.toList();

  @override
  Future<void> saveUser(User user) async {
    _users[user.id] = user;
  }
}

class MockingApp extends StatelessWidget {
  const MockingApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mocking Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blueGrey, useMaterial3: true),
      home: const MockingPage(),
    );
  }
}

class MockingPage extends StatefulWidget {
  const MockingPage({super.key});

  @override
  State<MockingPage> createState() => _MockingPageState();
}

class _MockingPageState extends State<MockingPage> {
  final _repo = MemoryUserRepository();
  late final UserService _service;
  List<User> _users = [];

  @override
  void initState() {
    super.initState();
    _service = UserService(_repo);
    _loadUsers();
  }

  Future<void> _loadUsers() async {
    await _repo.saveUser(const User(id: 1, name: 'Ali', email: 'ali@test.com'));
    await _repo.saveUser(const User(id: 2, name: 'Sara', email: 'sara@test.com'));
    final users = await _service.getUsers();
    if (mounted) setState(() => _users = users);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mocking Demo')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: _users.map((u) => ListTile(
          leading: CircleAvatar(child: Text('${u.id}')),
          title: Text(u.name),
          subtitle: Text(u.email),
        )).toList(),
      ),
    );
  }
}

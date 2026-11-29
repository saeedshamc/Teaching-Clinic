// جلسه ۹۰ — Clean Architecture Demo
// اجرا: flutter run
// ساختار: lib/domain, lib/data, lib/presentation
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const CleanArchApp());

// ==================== DOMAIN LAYER ====================

// Entity — business object
class User {
  final String id;
  final String name;
  final String email;
  User({required this.id, required this.name, required this.email});
}

// Repository interface — contract
abstract class UserRepository {
  Future<User> getUser(String id);
  Future<List<User>> getUsers();
  Future<void> createUser(User user);
}

// Use Case — business logic
class GetUser {
  final UserRepository repository;
  GetUser(this.repository);

  Future<User> call(String id) => repository.getUser(id);
}

class GetUsers {
  final UserRepository repository;
  GetUsers(this.repository);

  Future<List<User>> call() => repository.getUsers();
}

// ==================== DATA LAYER ====================

// Mock data source
class MockUserDataSource {
  final List<User> _users = [
    User(id: '1', name: 'Alice', email: 'alice@example.com'),
    User(id: '2', name: 'Bob', email: 'bob@example.com'),
    User(id: '3', name: 'Carol', email: 'carol@example.com'),
  ];

  Future<User?> getById(String id) async {
    await Future.delayed(const Duration(milliseconds: 500));
    return _users.firstWhere((u) => u.id == id);
  }

  Future<List<User>> getAll() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return List.from(_users);
  }

  Future<void> create(User user) async {
    await Future.delayed(const Duration(milliseconds: 300));
    _users.add(user);
  }
}

// Repository implementation
class UserRepositoryImpl implements UserRepository {
  final MockUserDataSource dataSource;
  UserRepositoryImpl(this.dataSource);

  @override
  Future<User> getUser(String id) async {
    final user = await dataSource.getById(id);
    if (user == null) throw Exception('User not found');
    return user;
  }

  @override
  Future<List<User>> getUsers() => dataSource.getAll();

  @override
  Future<void> createUser(User user) => dataSource.create(user);
}

// ==================== PRESENTATION LAYER ====================

// ViewModel — presentation logic
class UserViewModel extends ChangeNotifier {
  final GetUsers _getUsers;
  final GetUser _getUser;
  List<User> _users = [];
  User? _selectedUser;
  bool _isLoading = false;
  String? _error;

  UserViewModel(this._getUsers, this._getUser);

  List<User> get users => _users;
  User? get selectedUser => _selectedUser;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> loadUsers() async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _users = await _getUsers();
    } catch (e) {
      _error = e.toString();
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> selectUser(String id) async {
    _isLoading = true;
    notifyListeners();
    try {
      _selectedUser = await _getUser(id);
    } catch (e) {
      _error = e.toString();
    }
    _isLoading = false;
    notifyListeners();
  }
}

// UI
class CleanArchApp extends StatelessWidget {
  const CleanArchApp({super.key});

  @override
  Widget build(BuildContext context) {
    // DI — wire up dependencies
    final dataSource = MockUserDataSource();
    final repository = UserRepositoryImpl(dataSource);
    final getUsers = GetUsers(repository);
    final getUser = GetUser(repository);

    return ChangeNotifierProvider(
      create: (_) => UserViewModel(getUsers, getUser),
      child: MaterialApp(
        title: 'Clean Architecture',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo), useMaterial3: true),
        home: const UserListPage(),
      ),
    );
  }
}

class UserListPage extends StatefulWidget {
  const UserListPage({super.key});

  @override
  State<UserListPage> createState() => _UserListPageState();
}

class _UserListPageState extends State<UserListPage> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<UserViewModel>().loadUsers();
    });
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<UserViewModel>();
    return Scaffold(
      appBar: AppBar(title: const Text('Users (Clean Arch)')),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : vm.error != null
              ? Center(child: Text('Error: ${vm.error}'))
              : ListView.builder(
                  itemCount: vm.users.length,
                  itemBuilder: (context, i) {
                    final user = vm.users[i];
                    return ListTile(
                      leading: CircleAvatar(child: Text(user.name[0])),
                      title: Text(user.name),
                      subtitle: Text(user.email),
                      trailing: const Icon(Icons.chevron_right),
                      onTap: () => vm.selectUser(user.id),
                    );
                  },
                ),
    );
  }
}

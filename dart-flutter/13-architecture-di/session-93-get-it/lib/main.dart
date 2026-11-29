// جلسه ۹۳ — get_it و Dependency Injection
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:get_it/get_it.dart';

final getIt = GetIt.instance;

// ==================== SERVICES ====================

class ApiClient {
  Future<String> fetchData() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return 'Data from API';
  }
}

class AuthService {
  final ApiClient _api;
  AuthService(this._api);

  bool _isLoggedIn = false;
  bool get isLoggedIn => _isLoggedIn;

  Future<bool> login(String email, String password) async {
    await Future.delayed(const Duration(milliseconds: 800));
    await _api.fetchData(); // simulated API call
    _isLoggedIn = email.isNotEmpty && password.length >= 6;
    return _isLoggedIn;
  }

  void logout() => _isLoggedIn = false;
}

class UserRepository {
  final ApiClient _api;
  UserRepository(this._api);

  Future<List<String>> getUsers() async {
    final data = await _api.fetchData();
    return [data, 'User 2', 'User 3'];
  }
}

// ==================== VIEWMODEL ====================

class HomeViewModel extends ChangeNotifier {
  final UserRepository _repository;
  final AuthService _auth;
  List<String> _users = [];
  bool _isLoading = false;
  String? _error;

  HomeViewModel(this._repository, this._auth);

  List<String> get users => _users;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isLoggedIn => _auth.isLoggedIn;

  Future<void> loadUsers() async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _users = await _repository.getUsers();
    } catch (e) {
      _error = e.toString();
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> login(String email, String password) async {
    final success = await _auth.login(email, password);
    if (success) await loadUsers();
    notifyListeners();
  }

  void logout() {
    _auth.logout();
    _users.clear();
    notifyListeners();
  }
}

// ==================== DI SETUP ====================

void setupDependencies() {
  // Singleton — one instance
  getIt.registerSingleton<ApiClient>(ApiClient());

  // Lazy singleton — created on first access
  getIt.registerLazySingleton<AuthService>(() => AuthService(getIt<ApiClient>()));

  // Factory — new instance each time
  getIt.registerFactory<UserRepository>(() => UserRepository(getIt<ApiClient>()));
}

// ==================== APP ====================

class DiApp extends StatelessWidget {
  const DiApp({super.key});

  @override
  Widget build(BuildContext context) {
    // Get dependencies from get_it
    final repository = getIt<UserRepository>();
    final auth = getIt<AuthService>();

    return ChangeNotifierProvider(
      create: (_) => HomeViewModel(repository, auth),
      child: MaterialApp(
        title: 'DI with get_it',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple), useMaterial3: true),
        home: const HomePage(),
      ),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  @override
  void initState() {
    super.initState();
    setupDependencies();
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<HomeViewModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('DI with get_it'),
        actions: [
          if (vm.isLoggedIn)
            IconButton(icon: const Icon(Icons.logout), onPressed: vm.logout),
        ],
      ),
      body: vm.isLoggedIn
          ? _buildUserList(vm)
          : _buildLoginForm(vm),
    );
  }

  Widget _buildLoginForm(HomeViewModel vm) {
    final emailController = TextEditingController();
    final passwordController = TextEditingController();
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.lock, size: 64),
            const SizedBox(height: 16),
            const Text('Login Required', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            TextField(controller: emailController, decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder())),
            const SizedBox(height: 12),
            TextField(controller: passwordController, decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder()), obscureText: true),
            const SizedBox(height: 24),
            FilledButton.icon(
              onPressed: () => vm.login(emailController.text, passwordController.text),
              icon: const Icon(Icons.login),
              label: const Text('Login'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildUserList(HomeViewModel vm) {
    return vm.isLoading
        ? const Center(child: CircularProgressIndicator())
        : vm.error != null
            ? Center(child: Text('Error: ${vm.error}'))
            : ListView.builder(
                itemCount: vm.users.length,
                itemBuilder: (context, i) => ListTile(
                  leading: CircleAvatar(child: Text(vm.users[i][0])),
                  title: Text(vm.users[i]),
                ),
              );
  }
}

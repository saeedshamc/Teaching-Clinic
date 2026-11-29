# پاسخ تمرین‌های جلسه ۹۱

## آسان
```dart
class CounterViewModel extends ChangeNotifier {
  int _count = 0;
  int get count => _count;
  void increment() { _count++; notifyListeners(); }
}

class CounterView extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final vm = context.watch<CounterViewModel>();
    return Text('${vm.count}');
  }
}
```

## متوسط
```dart
abstract class UserRepository {
  Future<List<User>> getUsers();
}

class UserRepositoryImpl implements UserRepository { ... }

class UserViewModel extends ChangeNotifier {
  final UserRepository _repository;
  UserViewModel(this._repository);
  Future<void> loadUsers() async { ... }
}
```

## سخت
```dart
// Async states
class AsyncViewModel extends ChangeNotifier {
  AsyncState _state = AsyncState.loading();
  AsyncState get state => _state;

  Future<void> load() async {
    _state = AsyncState.loading();
    notifyListeners();
    try {
      final data = await fetch();
      _state = AsyncState.success(data);
    } catch (e) {
      _state = AsyncState.error(e.toString());
    }
    notifyListeners();
  }
}

// Form validation in VM
class FormViewModel extends ChangeNotifier {
  String? _emailError;
  String? get emailError => _emailError;

  void validateEmail(String email) {
    _emailError = email.contains('@') ? null : 'Invalid email';
    notifyListeners();
  }
}
```

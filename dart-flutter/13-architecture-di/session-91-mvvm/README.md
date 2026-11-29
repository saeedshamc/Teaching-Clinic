# جلسه ۹۱ — MVVM (Model-View-ViewModel)

## اهداف یادگیری
- MVVM pattern
- Model, View, ViewModel responsibilities
- Data binding با ChangeNotifier
- ViewModel برای presentation logic
- Repository برای data access
- vs Clean Architecture
- vs MVP و MVC

## پیش‌نیازها
- جلسه ۹۰ (Clean Architecture)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### MVVM — سه جزء
- **Model**: data و business logic (entities, repositories)
- **View**: UI (Widgets) — passive، فقط display
- **ViewModel**: presentation logic — state، commands، validation

### ViewModel
```dart
class UserViewModel extends ChangeNotifier {
  final UserRepository _repository;
  List<User> _users = [];
  bool _isLoading = false;

  List<User> get users => _users;
  bool get isLoading => _isLoading;

  Future<void> loadUsers() async {
    _isLoading = true;
    notifyListeners();
    _users = await _repository.getUsers();
    _isLoading = false;
    notifyListeners();
  }
}
```

### View — فقط display
```dart
class UserListView extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final vm = context.watch<UserViewModel>();
    return vm.isLoading
      ? CircularProgressIndicator()
      : ListView(children: vm.users.map((u) => UserTile(u)).toList());
  }
}
```

## کد مهم

`lib/main.dart` — MVVM با product catalog.

## Legacy note
MVVM هنوز پرکاربرد است — مخصوصاً با Flutter که View reactive است.

## خطاهای رایج
- ViewModel وابسته به Widget → نقض separation
- Business logic در View → hard to test
- Model بدون repository → tight coupling

## جمع‌بندی
MVVM برای medium apps — ساده‌تر از Clean Architecture ولی structured.

**جلسهٔ بعد:** Repository Pattern.

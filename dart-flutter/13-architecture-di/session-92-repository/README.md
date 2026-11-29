# جلسه ۹۲ — Repository Pattern

## اهداف یادگیری
- Repository pattern چیست
- Abstract repository interface
- Multiple data sources (remote, local, cache)
- Data mapping (DTO → Entity)
- Error handling و fallback
- Offline-first strategy
- Testing repositories

## پیش‌نیازها
- جلسه‌های ۹۰–۹۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Repository — abstraction layer
```dart
abstract class UserRepository {
  Future<User> getUser(String id);
  Future<List<User>> getUsers();
  Future<void> createUser(User user);
}
```

### Implementation — multiple sources
```dart
class UserRepositoryImpl implements UserRepository {
  final RemoteDataSource remote;
  final LocalDataSource local;

  Future<List<User>> getUsers() async {
    try {
      final remoteUsers = await remote.getUsers();
      await local.cacheUsers(remoteUsers);
      return remoteUsers;
    } catch (e) {
      return await local.getCachedUsers(); // offline fallback
    }
  }
}
```

### DTO → Entity mapping
```dart
class UserDto {
  final String id;
  final String name;
  UserDto.fromJson(Map<String, dynamic> json) : id = json['id'], name = json['name'];
  User toEntity() => User(id: id, name: name);
}
```

## کد مهم

`lib/main.dart` — repository با remote + local + cache.

## Legacy note
Repository pattern هنوز gold standard برای data layer — decouple UI از data source.

## خطاهای رایج
- Repository در UI layer → باید در data layer باشد
- DTO در domain layer → باید فقط در data layer
- Cache بدون invalidation strategy → stale data

## جمع‌بندی
Repository single source of truth برای data — UI فقط با repository کار می‌کند.

**جلسهٔ بعد:** get_it و DI.

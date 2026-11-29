# جلسه ۹۳ — get_it و Dependency Injection

## اهداف یادگیری
- Dependency Injection چیست
- get_it package
- registerSingleton, registerFactory, registerLazySingleton
- Service locator pattern
- DI برای testability
- vs Provider/Bloc DI
- Module organization

## پیش‌نیازها
- جلسه‌های ۹۰–۹۲

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### get_it — service locator
```dart
final getIt = GetIt.instance;

// Register
getIt.registerSingleton<ApiClient>(ApiClient());
getIt.registerFactory<UserRepository>(() => UserRepositoryImpl(getIt<ApiClient>()));
getIt.registerLazySingleton<AuthService>(() => AuthService(getIt<ApiClient>()));

// Use
final repo = getIt<UserRepository>();
final auth = getIt<AuthService>();
```

### Setup
```dart
Future<void> setupDependencies() async {
  final getIt = GetIt.instance;
  getIt.registerSingleton<ApiClient>(ApiClient());
  getIt.registerFactory<UserRepository>(() => UserRepositoryImpl(getIt<ApiClient>()));
}

void main() async {
  await setupDependencies();
  runApp(MyApp());
}
```

### vs Provider DI
- Provider: widget tree based، scoped
- get_it: global service locator، no widget tree dependency

## کد مهم

`lib/main.dart` — DI setup با get_it.

## Legacy note
`get_it` هنوز استفاده می‌شود ولی برای Flutter apps معمولاً `Provider` یا `Riverpod` کافی است — get_it برای non-UI services.

## خطاهای رایج
- `getIt<T>()` قبل از register → error
- register در `build` → memory leak
- Circular dependencies → infinite loop

## جمع‌بندی
get_it برای service locator — decouple object creation از usage.

**جلسهٔ بعد:** پروژهٔ معماری.

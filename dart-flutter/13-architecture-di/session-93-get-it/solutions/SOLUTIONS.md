# پاسخ تمرین‌های جلسه ۹۳ — get_it و DI

## آسان
```dart
final getIt = GetIt.instance;
getIt.registerSingleton<ApiClient>(ApiClient());

final api = getIt<ApiClient>();
```

## متوسط
```dart
// Singleton — one instance
getIt.registerSingleton<AuthService>(AuthService());

// LazySingleton — created on first access
getIt.registerLazySingleton<UserRepository>(() => UserRepository(getIt<ApiClient>()));

// Factory — new instance each time
getIt.registerFactory<ReportService>(() => ReportService(getIt<ApiClient>()));
```

## سخت
```dart
// Modules
class DataModule {
  static void init() {
    getIt.registerSingleton<ApiClient>(ApiClient());
    getIt.registerLazySingleton<UserRepository>(() => UserRepositoryImpl(getIt<ApiClient>()));
  }
}

class ServiceModule {
  static void init() {
    getIt.registerLazySingleton<AuthService>(() => AuthService(getIt<ApiClient>()));
    getIt.registerSingleton<NotificationService>(NotificationService());
  }
}

// Testing — override
getIt.registerSingleton<ApiClient>(MockApiClient()); // in test setup
```

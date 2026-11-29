# پروژهٔ جلسه ۹۲ — Task Manager با Repository

## صورت پروژه
یک task manager با Repository pattern بسازید:
- `Task` — entity
- `TaskRepository` — interface
- `TaskRepositoryImpl` — remote + local + cache
- `TaskRemoteDataSource` — simulated API
- `TaskLocalDataSource` — local cache
- `TaskListViewModel` — ChangeNotifier
- `TaskListView` — UI با offline indicator
- `AddTaskPage` — form برای new task
- `OfflineBanner` — وقتی offline است

نمونه:
```
Tasks (5)
[ ] Task 1 — Work
[x] Task 2 — Personal
[ ] Task 3 — Work

⚠️ Offline mode — showing cached data
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

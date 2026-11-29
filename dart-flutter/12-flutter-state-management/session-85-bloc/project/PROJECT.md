# پروژهٔ جلسه ۸۵ — Task Manager با Bloc

## صورت پروژه
یک task manager با Bloc بسازید:
- `TaskBloc` — events برای add/complete/delete
- `TaskState` — loading/loaded/error states
- `TaskList` — BlocBuilder برای tasks
- `AddTaskForm` — form برای new task
- `TaskFilter` — filter by status
- `TaskStats` — stats با BlocSelector
- `TaskDetail` — detail view

نمونه:
```
Tasks (5)
[ ] Buy groceries — Personal
[x] Finish report — Work
[ ] Call dentist — Personal

Events: AddTask, CompleteTask, DeleteTask, FilterTasks
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

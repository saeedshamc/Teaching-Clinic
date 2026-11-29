# پروژهٔ جلسه ۶۸ — Kanban Board

## صورت پروژه
یک Kanban board ساده بسازید:
- `KanbanColumn` — ستون با title و list
- `TaskCard` — کارت با title, description, priority
- `DraggableTask` — کارت قابل drag بین ستون‌ها
- `DragTargetColumn` — ستون که کارت را قبول می‌کند
- `AddTaskDialog` — برای اضافه کردن تسک
- `TaskDetail` — نمایش جزئیات با tap

نمونه:
```
[To Do]        [In Progress]    [Done]
┌─────────┐    ┌─────────┐      ┌─────────┐
│ Task 1  │    │ Task 2  │      │ Task 3  │
│ High    │    │ Medium  │      │ Low     │
└─────────┘    └─────────┘      └─────────┘
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

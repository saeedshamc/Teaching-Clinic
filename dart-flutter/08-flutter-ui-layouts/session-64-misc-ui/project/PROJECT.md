# پروژهٔ جلسه ۶۴ — Notification Center

## صورت پروژه
یک notification center بسازید:
- `NotificationItem` — icon, title, message, time, read/unread
- `NotificationBadge` — badge با unread count
- `NotificationList` — list با swipe to dismiss
- `NotificationSettings` — dialog برای settings
- `EmptyState` — وقتی notification نیست
- `MarkAllRead` — button برای mark all as read

نمونه:
```
Notifications (3)
┌─────────────────────────┐
│ 🔔 New message          │
│   John sent you a msg   │
│   2 min ago             │
└─────────────────────────┘
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

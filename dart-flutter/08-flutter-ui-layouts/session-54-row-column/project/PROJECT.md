# پروژهٔ جلسه ۵۴ — Dashboard Layout

## صورت پروژه
یک dashboard layout بسازید:
- `Header` — Row با title + actions
- `StatsRow` — Row با ۳ Expanded stat cards
- `ChartSection` — placeholder برای chart
- `ActivityList` — Column با activity items
- `Sidebar` — Column با navigation items (fixed width)
- `MainContent` — Column با header + stats + chart + activity

نمونه:
```
┌──────────┬────────────────────────────┐
│ Sidebar  │ Header                    │
│          │ [Stats] [Stats] [Stats]   │
│ Home     │ Chart placeholder         │
│ Stats    │ Activity list...          │
│ Settings │                            │
└──────────┴────────────────────────────┘
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

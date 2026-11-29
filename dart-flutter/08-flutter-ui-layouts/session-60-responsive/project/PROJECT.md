# پروژهٔ جلسه ۶۰ — Adaptive Dashboard

## صورت پروژه
یک dashboard بسازید که:
- `ResponsiveLayout` — mobile/tablet/desktop layouts
- `Sidebar` — fixed width در tablet/desktop، bottom nav در mobile
- `StatsGrid` — columns count بر اساس width
- `ContentArea` — cards با responsive grid
- `Header` — responsive app bar
- `Breakpoint` — helper class برای breakpoint constants

نمونه:
```
Mobile (<600):    [Header] [Stats 2col] [Content]
Tablet (600-900): [Sidebar] [Header] [Stats 3col] [Content]
Desktop (>900):   [Sidebar] [Header] [Stats 4col] [Content+Sidebar]
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

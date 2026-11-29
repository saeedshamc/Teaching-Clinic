# پروژهٔ جلسه ۵۵ — Profile Header با Stack

## صورت پروژه
یک profile header بسازید:
- `CoverImage` — gradient placeholder با height 200
- `Avatar` — CircleAvatar که روی cover overlap شود
- `NameSection` — نام + bio در زیر avatar
- `ActionButtons` — Row با Edit/Follow buttons
- `StatsRow` — Row با posts/followers/following
- `Badges` — Positioned badges روی avatar

نمونه:
```
┌──────────────────────────────┐
│  ▓▓▓▓ Cover Image ▓▓▓▓      │
│      ┌─────┐                 │
│      │ 👤  │  Ali Rezaei     │
│      └─────┘  Software Dev   │
│      [Edit] [Follow]         │
│      42 posts | 1.2K followers│
└──────────────────────────────┘
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

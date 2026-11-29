# پروژهٔ جلسه ۵۷ — Social Media Feed

## صورت پروژه
یک social media feed بسازید:
- `FeedHeader` — SliverAppBar با user avatar + stats
- `StoryRow` — horizontal stories (SliverToBoxAdapter + ListView)
- `PostCard` — image + caption + likes + comments
- `FeedPage` — CustomScrollView با همهٔ sections
- `CreatePostButton` — FAB برای new post

نمونه:
```
┌──────────────────────────────┐
│  👤 Ali Rezaei    [Edit]     │  ← SliverAppBar
│  42 posts | 1.2K followers   │
├──────────────────────────────┤
│ [Story1][Story2][Story3]...  │  ← Horizontal
├──────────────────────────────┤
│ ┌──────────────────────────┐ │
│ │ 📷 Post image           │ │
│ │ Caption...              │ │
│ │ ❤️ 234  💬 12  ↗️ 45    │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

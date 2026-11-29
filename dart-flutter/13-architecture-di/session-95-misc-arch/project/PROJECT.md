# پروژهٔ جلسه ۹۵ — Social Media App با Feature-First

## صورت پروژه
یک social media app با feature-first architecture بسازید:
- `features/auth/` — login, register, profile
- `features/feed/` — posts list, create post, like/comment
- `features/messages/` — chat list, chat detail
- `features/profile/` — user profile, edit profile
- `features/notifications/` — notifications list
- `core/` — shared models, network, storage, utils
- `di/` — get_it setup برای همهٔ features
- `app/` — main app با routing

نمونه:
```
features/
  auth/
    data/auth_repository.dart
    domain/auth_viewmodel.dart
    presentation/login_page.dart
  feed/
    data/post_repository.dart
    domain/post_viewmodel.dart
    presentation/feed_page.dart
  ...
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`

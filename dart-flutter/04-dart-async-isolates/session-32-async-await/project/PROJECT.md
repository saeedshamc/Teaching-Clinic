# پروژهٔ جلسه ۳۲ — Data Fetcher

## صورت پروژه
یک data fetcher بسازید:
- `fetchUser(id)` → user با delay متفاوت بر اساس id
- `fetchPosts(userId)` → posts
- `fetchComments(postId)` → comments
- `loadUserData(id)` → user + posts را موازی بگیرد
- error handling برای user ناموجود

نمونه:
```
Loading user 1...
User: Ali | Posts: 3
Loading user 999...
Error: User not found
```

## پاسخ
`solution/main.dart`

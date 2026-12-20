# راه‌حل تمرین‌های جلسهٔ ۱۸۰

## آسان
```kotlin
val user = FirebaseAuth.getInstance().currentUser
repo.send(user?.displayName ?: "anonymous", text)
```
`Message(timestamp = com.google.firebase.firestore.FieldValue.serverTimestamp() as Long)` — یا timestamp را Firestore-managed کنید.

## متوسط
Typing: یک document `typing/{userId}` با `isTyping: true` + `lastActive` — بقیه listener روی آن می‌گیرند و بعد از ۳ ثانیه false می‌شود.
```kotlin
messagesRef.orderBy("timestamp").startAfter(lastVisible).limit(20)
```

## سخت
Reactions: `messages/{id}/reactions/{emoji}` subcollection + `FieldValue.increment(1)` برای count.
Offline: `FirebaseFirestore.getInstance().firestoreSettings = FirebaseFirestoreSettings.Builder().setPersistenceEnabled(true).build()`

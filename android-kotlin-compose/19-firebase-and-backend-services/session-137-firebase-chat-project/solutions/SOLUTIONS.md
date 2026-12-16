# راه‌حل تمرین‌های جلسه ۱۳۷

## آسان

```kotlin
implementation(libs.firebase.auth)
implementation(libs.firebase.firestore)
```

```kotlin
auth.signInAnonymously()
```

## متوسط

```kotlin
db.collection("messages").add(
    ChatMessage(sender = uid, text = input, timestamp = System.currentTimeMillis())
)
```

```kotlin
db.collection("messages")
    .orderBy("timestamp")
    .addSnapshotListener { snapshot, _ -> /* update UI */ }
```

## سخت

```
match /rooms/{roomId}/messages/{msgId} {
  allow read, write: if request.auth != null;
}
```

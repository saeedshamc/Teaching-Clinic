# جلسه ۱۳۷ — پروژه چت Firebase

پروژهٔ نهایی ماژول Firebase — ترکیب Auth و Firestore برای چت real-time.

## اهداف یادگیری

- Anonymous Auth برای ورود بدون فرم.
- Firestore `orderBy` برای مرتب‌سازی پیام‌ها.
- `addSnapshotListener` برای real-time chat.
- `LazyColumn` با auto-scroll.
- (اختیاری) Security Rules برای چت‌روم‌ها.

## پیش‌نیازها

- جلسات ۱۳۲ و ۱۳۳ کامل شده باشند.
- Firebase Console با Auth (Anonymous) و Firestore فعال.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Auth

```kotlin
LaunchedEffect(Unit) {
    if (auth.currentUser == null) {
        auth.signInAnonymously()
    }
    userEmail = auth.currentUser?.uid ?: "unknown"
}
```

Anonymous auth برای demo کافی است — در production از email/Google استفاده کنید.

---

## بخش ۲ — Data Model

```kotlin
data class ChatMessage(
    val sender: String = "",
    val text: String = "",
    val timestamp: Long = 0L
)
```

> فیلدهای `val` با default value — Firestore به constructor پیش‌فرض نیاز دارد.

---

## بخش ۳ — Send

```kotlin
db.collection("messages").add(
    ChatMessage(
        sender = userEmail,
        text = input,
        timestamp = System.currentTimeMillis()
    )
)
```

---

## بخش ۴ — Listen

```kotlin
db.collection("messages")
    .orderBy("timestamp")
    .addSnapshotListener { snapshot, _ ->
        messages = snapshot?.documents?.mapNotNull {
            it.toObject(ChatMessage::class.java)
        } ?: emptyList()
    }
```

`orderBy` بدون index کار می‌کند چون فقط یک فیلد است.

---

## بخش ۵ — Auto-scroll

```kotlin
LaunchedEffect(messages.size) {
    if (messages.isNotEmpty()) {
        listState.animateScrollToItem(messages.size - 1)
    }
}
```

---

## بخش ۶ — Security Rules (پیشرفته)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{msgId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
                    && request.resource.data.sender == request.auth.uid;
    }
  }
}
```

> `sender == request.auth.uid` جلوی جعل هویت را می‌گیرد.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `orderBy` بدون `where` | فقط `orderBy` کافی است |
| data class بدون default | Firestore به constructor پیش‌فرض نیاز دارد |
| `sender` از user input | همیشه از `auth.currentUser.uid` |
| listener بدون cleanup | در Compose با `DisposableEffect` manage کنید |
| بدون index برای query پیچیده | در Firebase Console index بسازید |

---

## جمع‌بندی

این پروژه Firebase Auth و Firestore را برای ساخت چت real-time ترکیب می‌کند — پایان ماژول Firebase.

**فاز ۱۲ ادامه دارد:** `20-adaptive-and-multi-form-factor/` — Window Size Classes، تبلت، Wear OS.

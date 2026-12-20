# جلسهٔ ۱۸۰ — پروژهٔ نهایی ۲: چت Real-time با Firebase

## اهداف یادگیری
- Firestore real-time listener با `callbackFlow`
- Flow در UI با `collectAsState`
- ساختار repository برای Firebase
- UI چت با LazyColumn + auto-scroll

## پیش‌نیازها
- Firebase Firestore (جلسهٔ ۱۳۳)
- Coroutines Flow (فاز ۴)
- Compose LazyColumn

## مدت پیشنهادی: ۱۵۰ دقیقه

## معماری

```text
Firestore (messages collection)
    ↑ snapshot listener
ChatRepository.observeMessages(): Flow<List<Message>>
    ↑ stateIn
ChatViewModel
    ↑ collectAsState
ChatScreen (LazyColumn + input)
```

## اجزای کلیدی

**۱. Repository با callbackFlow:**
```kotlin
fun observeMessages(): Flow<List<Message>> = callbackFlow {
    val listener = messagesRef
        .orderBy("timestamp", Query.Direction.DESCENDING)
        .limit(50)
        .addSnapshotListener { snapshot, error ->
            if (error != null) { close(error); return@addSnapshotListener }
            val msgs = snapshot?.documents?.mapNotNull { doc ->
                doc.toObject(Message::class.java)?.copy(id = doc.id)
            } ?: emptyList()
            trySend(msgs.reversed())
        }
    awaitClose { listener.remove() }   // cleanup مهم!
}
```

**۲. ViewModel:**
```kotlin
val messages = repo.observeMessages().stateIn(
    viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList()
)
```

**۳. UI با auto-scroll:**
```kotlin
LaunchedEffect(messages.size) {
    if (messages.isNotEmpty()) listState.animateScrollToItem(messages.lastIndex)
}
```

## Firestore Security Rules (پیشنهادی)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /messages/{id} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if false;  // پیام‌ها immutable
    }
  }
}
```

## چک‌لیست

- [x] `callbackFlow` با `awaitClose` cleanup
- [x] `stateIn` در ViewModel
- [x] Compose UI با LazyColumn و auto-scroll
- [x] `compileDebugKotlin` موفق (تأییدشده)

## گسترش‌های پیشنهادی

- Firebase Auth برای sender identity
- typing indicator با presence
- image messages با Firebase Storage
- pagination با `startAfter`
- FCM برای notification وقتی app بسته است

**جلسهٔ بعدی:** session-181 — اپ Multi-Module Clean Architecture

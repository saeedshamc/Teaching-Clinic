# جلسه ۱۳۳ — Firestore

## اهداف یادگیری

- Firestore به‌عنوان NoSQL document database.
- `FirebaseFirestore` instance.
- `collection().add()` برای نوشتن.
- `addSnapshotListener` برای real-time updates.
- `whereEqualTo` برای query.
- `document(id).update/delete` برای تغییر.

## پیش‌نیازها

- جلسهٔ ۱۳۲ کامل شده باشد.
- Firebase Console با Firestore فعال.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependency

```kotlin
implementation(libs.firebase.firestore) // BoM نسخه را مدیریت می‌کند
```

---

## بخش ۲ — نوشتن Document

```kotlin
data class Patient(val name: String = "", val age: Int = 0)

db.collection("patients").add(Patient(name = "Ali", age = 30))
    .addOnSuccessListener { docRef ->
        // docRef.id = generated id
    }
```

برای ID سفارشی:

```kotlin
db.collection("patients").document("patient-001").set(patient)
```

---

## بخش ۳ — خواندن با Listener (Real-time)

```kotlin
db.collection("patients").addSnapshotListener { snapshot, error ->
    if (error != null) { /* handle */ return@addSnapshotListener }
    val patients = snapshot?.documents?.map { doc ->
        doc.toObject(Patient::class.java)
    } ?: emptyList()
    // update UI
}
```

هر تغییر در collection، listener دوباره اجرا می‌شود — ideal برای chat و live data.

---

## بخش ۴ — Query

```kotlin
db.collection("patients")
    .whereEqualTo("age", 30)
    .orderBy("name")
    .limit(10)
    .get()
    .addOnSuccessListener { docs -> /* ... */ }
```

---

## بخش ۵ — Update و Delete

```kotlin
db.collection("patients").document(id).update("name", "New Name")
db.collection("patients").document(id).delete()
```

---

## بخش ۶ — Security Rules

در Firebase Console > Firestore > Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /patients/{doc} {
      allow read, write: if request.auth != null;
    }
  }
}
```

> در production، rules دقیق‌تر بنویسید — حداقل `request.auth != null`.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `get()` به‌جای listener برای live data | `addSnapshotListener` استفاده کنید |
| data class بدون default value | Firestore به constructor پیش‌فرض نیاز دارد |
| بدون security rules | حداقل auth check بگذارید |
| `collection("patients")` تکرار در هر جا | یک `FirebaseFirestore` instance نگه دارید |
| تغییر state در background thread | listener روی main thread اجرا می‌شود |

---

## جمع‌بندی

در این جلسه Firestore را برای نوشتن، خواندن real-time و query کردن یاد گرفتید.

**جلسهٔ بعد:** `19-firebase-and-backend-services/session-134-storage-fcm/` — Storage و FCM

# جلسه ۱۳۴ — Storage و FCM

## اهداف یادگیری

- Firebase Storage برای فایل‌ها.
- `putBytes`/`putFile` برای آپلود.
- `getDownloadUrl` برای دانلود.
- Firebase Cloud Messaging (FCM) برای push notifications.
- `FirebaseMessagingService` برای دریافت پیام.

## پیش‌نیازها

- جلسهٔ ۱۳۳ کامل شده باشد.
- Firebase Console با Storage و Messaging فعال.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
implementation(libs.firebase.storage)
implementation(libs.firebase.messaging)
```

---

## بخش ۲ — Storage Upload

```kotlin
val storage = Firebase.storage
val ref = storage.reference.child("uploads/${UUID.randomUUID()}.txt")

ref.putBytes("Hello".toByteArray())
    .addOnSuccessListener { taskSnapshot ->
        // uploaded
    }
    .addOnFailureListener { e -> /* error */ }
```

برای فایل از `Uri`:

```kotlin
ref.putFile(uri)
```

---

## بخش ۳ — Download URL

```kotlin
ref.getDownloadUrl()
    .addOnSuccessListener { url ->
        // url.toString() — public URL
    }
```

---

## بخش ۴ — FCM Token

```kotlin
FirebaseMessaging.getInstance().token
    .addOnSuccessListener { token ->
        // send token to your server
    }
```

---

## بخش ۵ — FirebaseMessagingService

```kotlin
class MyFirebaseMessagingService : FirebaseMessagingService() {
    override fun onMessageReceived(message: RemoteMessage) {
        // handle notification/data message
    }

    override fun onNewToken(token: String) {
        // send new token to server
    }
}
```

Manifest:

```xml
<service
    android:name=".MyFirebaseMessagingService"
    android:exported="false">
    <intent-filter>
        <action android:name="com.google.firebase.MESSAGING_EVENT" />
    </intent-filter>
</service>
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `google-services.json` بدون Messaging | Firebase Console > Messaging فعال کنید |
| service بدون intent-filter | `MESSAGING_EVENT` لازم است |
| token را هر بار نگه ندارید | `onNewToken` را handle کنید |
| آپلود بدون progress | `addOnProgressListener` برای UI |
| `putFile` بدون permission | `READ_MEDIA_*` یا `READ_EXTERNAL_STORAGE` لازم است |

---

## جمع‌بندی

در این جلسه Firebase Storage و FCM را یاد گرفتید.

**جلسهٔ بعد:** `19-firebase-and-backend-services/session-135-remote-config-crashlytics/` — Remote Config و Crashlytics

# راه‌حل تمرین‌های جلسه ۱۳۴

## آسان

```kotlin
implementation(libs.firebase.storage)
implementation(libs.firebase.messaging)
```

```kotlin
FirebaseMessaging.getInstance().token
    .addOnSuccessListener { token -> /* ... */ }
```

## متوسط

```kotlin
storage.reference.child("uploads/file.txt")
    .putBytes(bytes)
    .addOnSuccessListener { /* ... */ }
```

```kotlin
storage.reference.child("uploads/file.txt")
    .getDownloadUrl()
    .addOnSuccessListener { url -> /* ... */ }
```

## سخت

```kotlin
class MyFirebaseMessagingService : FirebaseMessagingService() {
    override fun onMessageReceived(message: RemoteMessage) { /* ... */ }
    override fun onNewToken(token: String) { /* ... */ }
}
```

```xml
<service
    android:name=".MyFirebaseMessagingService"
    android:exported="false">
    <intent-filter>
        <action android:name="com.google.firebase.MESSAGING_EVENT" />
    </intent-filter>
</service>
```

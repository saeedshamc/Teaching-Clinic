# جلسه ۱۳۲ — Firebase Setup و Auth

## اهداف یادگیری

- Firebase Console و ایجاد پروژه.
- `google-services.json` و google-services plugin.
- Firebase BoM برای مدیریت نسخه‌ها.
- `FirebaseAuth` برای email/password authentication.
- `AuthStateListener` برای ردیابی وضعیت ورود.

## پیش‌نیازها

- جلسهٔ ۱۳۱ کامل شده باشد.
- حساب Google برای Firebase Console.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Firebase Setup

1. در [Firebase Console](https://console.firebase.google.com) پروژهٔ جدید بسازید.
2. اپ Android با `applicationId` پروژه ثبت کنید.
3. `google-services.json` را دانلود و در `app/` کپی کنید.
4. plugin را در `app/build.gradle.kts` اعمال کنید:

```kotlin
plugins {
    alias(libs.plugins.gms)
}
```

5. version catalog:

```toml
[plugins]
gms = { id = "com.google.gms.google-services", version = "4.4.2" }
```

> `google-services.json` را هرگز commit نکنید — در `.gitignore` بگذارید.

---

## بخش ۲ — Dependencies

```toml
[versions]
firebase-bom = "33.7.0"

[libraries]
firebase-bom = { group = "com.google.firebase", name = "firebase-bom", version.ref = "firebase-bom" }
firebase-auth = { group = "com.google.firebase", name = "firebase-auth" }
```

```kotlin
dependencies {
    implementation(platform(libs.firebase.bom))
    implementation(libs.firebase.auth)
}
```

BoM نسخهٔ همهٔ کتابخانه‌های Firebase را یکجا مدیریت می‌کند — نسخهٔ جداگانه ننویسید.

---

## بخش ۳ — Email/Password Auth

```kotlin
private lateinit var auth: FirebaseAuth

override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    FirebaseApp.initializeApp(this)
    auth = Firebase.auth
}
```

```kotlin
// Sign up
auth.createUserWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            // user created
        }
    }

// Sign in
auth.signInWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            val user = auth.currentUser
        }
    }

// Sign out
auth.signOut()
```

---

## بخش ۴ — Auth State Listener

```kotlin
auth.addAuthStateListener { firebaseAuth ->
    val user = firebaseAuth.currentUser
    if (user != null) {
        // User is signed in
    } else {
        // User is signed out
    }
}
```

این listener به‌صورت خودکار هر تغییر وضعیت را گزارش می‌دهد — جایگزین `currentUser` دستی است.

---

## بخش ۵ — Other Auth Methods

```kotlin
// Password reset
auth.sendPasswordResetEmail(email)

// Google Sign-In (نیاز به Credential Manager در نسخه‌های جدید)
// Anonymous auth
auth.signInAnonymously()
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `google-services.json` را commit کنید | آن را در `.gitignore` بگذارید |
| BoM و نسخهٔ جداگانه همزمان | فقط BoM استفاده کنید |
| `Firebase.auth` بدون `initializeApp` | ابتدا `FirebaseApp.initializeApp(this)` |
| status را فقط یک‌بار set کنید | از `AuthStateListener` استفاده کنید |
| `currentUser` را در background بخوانید | listener قابل‌اعتمادتر است |

---

## جمع‌بندی

در این جلسه Firebase project ساختید، `google-services.json` را وصل کردید و email/password auth را پیاده‌سازی کردید.

**جلسهٔ بعد:** `19-firebase-and-backend-services/session-133-firestore/` — Firestore

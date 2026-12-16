# راه‌حل تمرین‌های جلسه ۱۳۲

## آسان

```kotlin
// build.gradle.kts (app)
alias(libs.plugins.gms)
```

`google-services.json` را در `app/` کپی کنید و plugin را sync کنید.

## متوسط

```kotlin
auth.createUserWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) { /* signed up */ }
    }
```

```kotlin
auth.signInWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) { /* signed in */ }
    }
```

## سخت

```kotlin
auth.addAuthStateListener { firebaseAuth ->
    val user = firebaseAuth.currentUser
    // update UI
}
```

```kotlin
auth.sendPasswordResetEmail(email)
```

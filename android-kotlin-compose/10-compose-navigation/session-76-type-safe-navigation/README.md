# جلسه ۷۶ — Type-Safe Navigation

## اهداف یادگیری

- Type-safe navigation را با `@Serializable` و `@Serializable` objects بشناسید.
- `toRoute<T>()` را برای arguments استفاده کنید.
- `kotlinx.serialization` plugin را اضافه کنید.
- Type-safe routes با data classes بسازید.

## پیش‌نیازها

- جلسهٔ ۷۵ کامل شده باشد.
- `kotlinx.serialization` را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Type-Safe Navigation؟

String-based routes خطا-prone هستند:

```kotlin
// خطرناک — typo در route
navController.navigate("profil")  // crash!
```

Type-safe navigation از Kotlin objects و data classes استفاده می‌کند:

```kotlin
navController.navigate(Profile(userId = 42))  // type-safe!
```

---

## بخش ۲ — Setup

### Dependencies

```kotlin
// libs.versions.toml
kotlinx-serialization = "1.7.3"

[plugins]
kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlin" }

[libraries]
kotlinx-serialization-json = { group = "org.jetbrains.kotlinx", name = "kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
```

```kotlin
// app/build.gradle.kts
plugins {
    alias(libs.plugins.kotlin.serialization)
}

dependencies {
    implementation(libs.kotlinx.serialization.json)
}
```

---

## بخش ۳ — Serializable Routes

```kotlin
@Serializable
object Home

@Serializable
data class Profile(val userId: Int)

@Serializable
data class Settings(val section: String = "general")
```

### NavHost

```kotlin
NavHost(navController, startDestination = Home) {
    composable<Home> { HomeScreen(navController) }
    composable<Profile> { backStackEntry ->
        val profile = backStackEntry.toRoute<Profile>()
        ProfileScreen(navController, profile.userId)
    }
    composable<Settings> { SettingsScreen(navController) }
}
```

### Navigate

```kotlin
navController.navigate(Home)
navController.navigate(Profile(userId = 42))
navController.navigate(Settings(section = "notifications"))
```

---

## بخش ۴ — Sealed Class Routes

```kotlin
@Serializable
sealed class AuthRoute {
    @Serializable object Login : AuthRoute()
    @Serializable object Register : AuthRoute()
    @Serializable data class ForgotPassword(val email: String) : AuthRoute()
}

NavHost(navController, startDestination = AuthRoute.Login) {
    composable<AuthRoute.Login> { LoginScreen(navController) }
    composable<AuthRoute.Register> { RegisterScreen(navController) }
    composable<AuthRoute.ForgotPassword> { backStackEntry ->
        val route = backStackEntry.toRoute<AuthRoute.ForgotPassword>()
        ForgotPasswordScreen(navController, route.email)
    }
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `@Serializable` | همهٔ routes باید `@Serializable` باشند |
| forget serialization plugin | `kotlin-serialization` plugin اضافه کنید |
| string routes با type-safe | فقط type-safe routes |
| forget `toRoute` | `backStackEntry.toRoute<T>()` برای arguments |
| non-serializable types | فقط primitive types و `@Serializable` classes |

---

## جمع‌بندی

در این جلسه type-safe navigation، `@Serializable` routes، `toRoute` و sealed class routes را یاد گرفتید.

**جلسهٔ بعد:** `10-compose-navigation/session-77-nested-graphs-deeplinks/` — Nested Graph و Deep Link

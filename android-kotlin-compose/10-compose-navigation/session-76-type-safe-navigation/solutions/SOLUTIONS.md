# راه‌حل تمرین‌های جلسه ۷۶

## آسان

```kotlin
@Serializable
object Home

@Serializable
data class Profile(val userId: Int)
```

```kotlin
navController.navigate(Profile(userId = 42))
```

```kotlin
val profile = backStackEntry.toRoute<Profile>()
```

## متوسط

```kotlin
@Serializable
data class Settings(
    val section: String = "general",
    val tab: Int = 0
)
```

## سخت

```kotlin
@Serializable
sealed class AuthRoute {
    @Serializable object Login : AuthRoute()
    @Serializable object Register : AuthRoute()
    @Serializable data class ForgotPassword(val email: String) : AuthRoute()
}
```

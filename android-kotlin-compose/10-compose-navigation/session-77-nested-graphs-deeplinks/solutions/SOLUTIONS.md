# راه‌حل تمرین‌های جلسه ۷۷

## آسان

```kotlin
navigation<AuthGraph>(startDestination = Login) {
    composable<Login> { LoginScreen() }
    composable<Register> { RegisterScreen() }
}
```

```kotlin
composable<Profile>(
    deepLinks = listOf(navDeepLink { uriPattern = "myapp://profile/{userId}" })
) { }
```

## متوسط

```kotlin
composable<Profile>(
    deepLinks = listOf(
        navDeepLink { uriPattern = "myapp://profile/{userId}" },
        navDeepLink { uriPattern = "https://example.com/profile/{userId}" }
    )
) { }
```

## سخت

```kotlin
if (isLoggedIn) {
    navController.navigate(Home)
} else {
    navController.navigate(Login)
}
```

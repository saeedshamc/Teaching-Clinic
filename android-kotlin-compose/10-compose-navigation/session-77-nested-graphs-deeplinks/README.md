# جلسه ۷۷ — Nested Graph و Deep Link

## اهداف یادگیری

- Nested navigation graphs را بشناسید.
- `navigation()` block برای group کردن destinations.
- Deep links را با `navDeepLink` پیاده کنید.
- Conditional navigation را درک کنید.

## پیش‌نیازها

- جلسهٔ ۷۶ کامل شده باشد.
- Type-safe navigation را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Nested Navigation Graphs

Nested graphs به شما اجازه می‌دهند destinations را group کنید:

```kotlin
NavHost(navController, startDestination = Home) {
    composable<Home> { HomeScreen() }

    // Auth graph
    navigation<AuthGraph>(startDestination = Login) {
        composable<Login> { LoginScreen() }
        composable<Register> { RegisterScreen() }
        composable<ForgotPassword> { ForgotPasswordScreen() }
    }

    // Settings graph
    navigation<SettingsGraph>(startDestination = Settings) {
        composable<Settings> { SettingsScreen() }
        composable<About> { AboutScreen() }
        composable<Privacy> { PrivacyScreen() }
    }
}
```

### Benefits

- Organization — screens را group می‌کند
- Independent back stack — هر graph back stack خودش را دارد
- Conditional navigation — می‌توانید graph را به‌صورت conditional نمایش دهید

---

## بخش ۲ — Deep Links

Deep links به شما اجازه می‌دهند screens را از خارج app باز کنید:

```kotlin
composable<Profile>(
    deepLinks = listOf(
        navDeepLink { uriPattern = "myapp://profile/{userId}" },
        navDeepLink { uriPattern = "https://example.com/profile/{userId}" }
    )
) { backStackEntry ->
    val profile = backStackEntry.toRoute<Profile>()
    ProfileScreen(profile.userId)
}
```

### Deep Link Types

| Type | Example |
|---|---|
| Custom scheme | `myapp://profile/42` |
| HTTPS | `https://example.com/profile/42` |
| Android App Links | `https://example.com/profile/42` (verified) |

---

## بخش ۳ — Conditional Navigation

```kotlin
// Navigate به graph یا screen بر اساس state
if (isLoggedIn) {
    navController.navigate(Home)
} else {
    navController.navigate(Login)
}
```

### با LaunchedEffect

```kotlin
LaunchedEffect(authState) {
    when (authState) {
        is AuthState.Authenticated -> navController.navigate(Home)
        is AuthState.Unauthenticated -> navController.navigate(Login)
    }
}
```

---

## بخش ۴ — Nested Graph Navigation

```kotlin
// Navigate به nested graph
navController.navigate(AuthGraph)

// Navigate به destination داخل graph
navController.navigate(Login)

// Back از nested graph
navController.popBackStack()
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `startDestination` برای nested graph | همیشه start destination مشخص کنید |
| deep link بدون arguments | arguments را در uriPattern تعریف کنید |
| forget `popUpTo` برای auth flow | `popUpTo` برای clear auth screens |
| heavy work در nested graph | ViewModel برای screen |
| forget `launchSingleTop` | برای avoid duplicate screens |

---

## جمع‌بندی

در این جلسه nested navigation graphs، deep links و conditional navigation را یاد گرفتید.

**جلسهٔ بعد:** `10-compose-navigation/session-78-bottom-bar-navigation/` — Bottom Bar Navigation

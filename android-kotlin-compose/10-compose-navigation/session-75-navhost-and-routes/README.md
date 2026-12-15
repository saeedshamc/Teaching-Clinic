# جلسه ۷۵ — NavHost و Route

## اهداف یادگیری

- `NavHost` و `NavHostController` را بشناسید.
- Route-based navigation را پیاده کنید.
- `navigate` و `popBackStack` را استفاده کنید.
- Dependency `navigation-compose` را اضافه کنید.

## پیش‌نیازها

- جلسهٔ ۷۴ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Navigation Compose چیست؟

Navigation Compose کتابخانهٔ رسمی Jetpack برای navigation در Compose است:

```kotlin
dependencies {
    implementation("androidx.navigation:navigation-compose:2.8.5")
}
```

---

## بخش ۲ — NavHost و Routes

```kotlin
@Composable
fun MyApp() {
    val navController = rememberNavController()

    NavHost(
        navController = navController,
        startDestination = "home"
    ) {
        composable("home") { HomeScreen(navController) }
        composable("profile") { ProfileScreen(navController) }
        composable("settings") { SettingsScreen(navController) }
    }
}
```

### Route چیست؟

Route یک string است که destination را مشخص می‌کند:

```kotlin
composable("home") { }        // route = "home"
composable("user/123") { }   // route = "user/123"
composable("user/{id}") { }  // route = "user/{id}" — با argument
```

---

## بخش ۳ — Navigate و popBackStack

```kotlin
// Navigate به screen جدید
navController.navigate("profile")

// Back به screen قبلی
navController.popBackStack()

// Back به home
navController.popBackStack("home", inclusive = false)

// Navigate با clear back stack
navController.navigate("profile") {
    popUpTo("home") { inclusive = true }
    launchSingleTop = true
}
```

---

## بخش ۴ — Route Arguments

```kotlin
composable(
    route = "user/{userId}",
    arguments = listOf(
        navArgument("userId") { type = NavType.IntType }
    )
) { backStackEntry ->
    val userId = backStackEntry.arguments?.getInt("userId")
    UserScreen(userId)
}

// Navigate با argument
navController.navigate("user/123")
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `rememberNavController` | همیشه `rememberNavController` |
| string routes برای type safety | Type-safe routes (جلسه ۷۶) |
| forget `popUpTo` برای navigation | `popUpTo` برای avoid stack buildup |
| heavy work در composable | ViewModel برای screen |
| forget `launchSingleTop` | برای avoid duplicate screens |

---

## جمع‌بندی

در این جلسه `NavHost`، routes، `navigate`، `popBackStack` و route arguments را یاد گرفتید.

**جلسهٔ بعد:** `10-compose-navigation/session-76-type-safe-navigation/` — Type-Safe Navigation

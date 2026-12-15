# راه‌حل تمرین‌های جلسه ۷۵

## آسان

```kotlin
NavHost(navController, startDestination = "home") {
    composable("home") { HomeScreen() }
    composable("profile") { ProfileScreen() }
}
```

```kotlin
navController.navigate("profile")
```

```kotlin
navController.popBackStack()
```

## متوسط

```kotlin
composable("user/{id}") { backStackEntry ->
    val id = backStackEntry.arguments?.getString("id")
}
```

## سخت

```kotlin
navigation(startDestination = "home", route = "main") {
    composable("home") { }
    composable("detail") { }
}
```

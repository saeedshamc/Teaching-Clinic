# راه‌حل تمرین‌های جلسه ۷۸

## آسان

```kotlin
NavigationBar {
    NavigationBarItem(
        icon = { Icon(Icons.Default.Home, null) },
        label = { Text("Home") },
        selected = currentDestination?.route == "home",
        onClick = { navController.navigate(Home) }
    )
}
```

```kotlin
navController.navigate(item.route) {
    popUpTo(navController.graph.findStartDestination().id) { saveState = true }
    launchSingleTop = true
    restoreState = true
}
```

## متوسط

```kotlin
BadgedBox(badge = { Badge { Text("3") } }) {
    Icon(Icons.Default.Notifications, null)
}
```

## سخت

```kotlin
if (isTablet) {
    NavigationRail { /* vertical nav */ }
} else {
    NavigationBar { /* bottom nav */ }
}
```

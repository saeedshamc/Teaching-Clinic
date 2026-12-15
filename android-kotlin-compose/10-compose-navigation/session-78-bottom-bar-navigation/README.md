# جلسه ۷۸ — Bottom Bar Navigation

## اهداف یادگیری

- `NavigationBar` و `NavigationBarItem` را بشناسید.
- Bottom navigation با `currentBackStackEntryAsState` پیاده کنید.
- `popUpTo`، `launchSingleTop` و `restoreState` را برای state preservation استفاده کنید.
- Selected state را با `hasRoute` بررسی کنید.

## پیش‌نیازها

- جلسهٔ ۷۷ کامل شده باشد.
- Type-safe navigation را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — NavigationBar در Material 3

> **نکته:** `BottomNavigation` و `BottomNavigationItem` در Material 3 منسوخ و حذف شدند — از `NavigationBar` و `NavigationBarItem` استفاده کنید.

```kotlin
NavigationBar {
    NavigationBarItem(
        icon = { Icon(Icons.Default.Home, contentDescription = "Home") },
        label = { Text("Home") },
        selected = ...,
        onClick = { ... }
    )
}
```

---

## بخش ۲ — پیاده‌سازی کامل

```kotlin
@Composable
fun MyApp() {
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentDestination = navBackStackEntry?.destination

    Scaffold(
        bottomBar = {
            NavigationBar {
                BottomNavItem.entries.forEach { item ->
                    NavigationBarItem(
                        icon = { Icon(item.icon, contentDescription = item.label) },
                        label = { Text(item.label) },
                        selected = currentDestination?.hasRoute(item.route::class) == true,
                        onClick = {
                            navController.navigate(item.route) {
                                popUpTo(navController.graph.findStartDestination().id) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        }
                    )
                }
            }
        }
    ) { padding ->
        NavHost(navController, startDestination = Home, modifier = Modifier.padding(padding)) {
            composable<Home> { HomeScreen() }
            composable<Profile> { ProfileScreen() }
            composable<Settings> { SettingsScreen() }
        }
    }
}
```

---

## بخش ۳ — State Preservation

سه option مهم در navigate:

| Option | کاربرد |
|---|---|
| `popUpTo(startDestination) { saveState = true }` | state tab قبلی را ذخیره کن |
| `launchSingleTop = true` | از duplicate screen جلوگیری کن |
| `restoreState = true` | state tab را برگردان |

بدون این options، هر بار که tab را عوض می‌کنید، state آن tab از دست می‌رود.

---

## بخش ۴ — Selected State با hasRoute

برای type-safe routes، `destination.route` رشتهٔ serialize شده است — برای مقایسه از `hasRoute` استفاده کنید:

```kotlin
selected = currentDestination?.hasRoute<Home>() == true
```

یا generic:

```kotlin
inline fun <reified T : Any> NavDestination.hasRoute(): Boolean =
    this.hasRoute(T::class)
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| استفاده از `BottomNavigation` | `NavigationBar` در M3 |
| فراموش کردن `popUpTo` | back stack را مدیریت کنید |
| `selected` با string compare | `hasRoute<T>()` برای type-safe |
| forget `saveState`/`restoreState` | state tabها را حفظ کنید |
| heavy work در tab screens | هر tab ViewModel خودش را داشته باشد |

---

## جمع‌بندی

در این جلسه `NavigationBar`، bottom navigation، state preservation و `hasRoute` را یاد گرفتید.

**جلسهٔ بعد:** `10-compose-navigation/session-79-transitions-shared-elements/` — Transition و Shared Element

# راه‌حل تمرین‌های جلسه ۸۰

## آسان

```kotlin
NavigationBar {
    NavigationBarItem(
        icon = { Icon(Icons.Default.Home, null) },
        label = { Text("Home") },
        selected = currentDestination?.hasRoute<Home>() == true,
        onClick = { navController.navigate(Home) }
    )
}
```

```kotlin
LazyColumn {
    items(patients) { patient ->
        PatientCard(patient) { navController.navigate(PatientDetail(patient.id)) }
    }
}
```

## متوسط

```kotlin
navigation<SettingsGraph>(startDestination = Settings) {
    composable<Settings> { SettingsScreen() }
    composable<Profile> { ProfileScreen() }
}
```

## سخت

```kotlin
var searchQuery by remember { mutableStateOf("") }
val filtered = patients.filter { it.name.contains(searchQuery) }
```

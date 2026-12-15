# جلسه ۸۰ — پروژه ناوبری چندصفحه‌ای

## اهداف یادگیری

- یک اپ کامل با Navigation Compose بسازید.
- Bottom navigation با state preservation.
- Type-safe routes با arguments.
- LazyColumn برای lists.
- Scaffold برای app structure.

## پیش‌نیازها

- جلسات ۷۵–۷۹ کامل شده باشد.
- همهٔ مبانی Navigation Compose را بشناسید.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پروژه Clinic App

یک اپ کلینیک با features زیر بسازید:

- Bottom navigation با ۳ tabs (خانه، بیماران، پروفایل)
- لیست بیماران با LazyColumn
- Detail screen برای هر بیمار
- Type-safe navigation با arguments
- Persian/RTL support

---

## بخش ۲ — Architecture

### Routes

```kotlin
@Serializable
object Home

@Serializable
object Patients

@Serializable
data class PatientDetail(val patientId: Int)

@Serializable
object Profile
```

### Navigation Structure

```kotlin
Scaffold(
    bottomBar = { NavigationBar { /* tabs */ } }
) { padding ->
    NavHost(navController, startDestination = Home, modifier = Modifier.padding(padding)) {
        composable<Home> { HomeScreen(navController) }
        composable<Patients> { PatientsScreen(navController) }
        composable<PatientDetail> { backStackEntry ->
            val detail = backStackEntry.toRoute<PatientDetail>()
            PatientDetailScreen(navController, detail.patientId)
        }
        composable<Profile> { ProfileScreen() }
    }
}
```

---

## بخش 3 — Implementation Details

### Bottom Navigation

```kotlin
NavigationBarItem(
    icon = { Icon(icon, contentDescription = label) },
    label = { Text(label) },
    selected = currentDestination?.hasRoute(route::class) == true,
    onClick = {
        navController.navigate(route) {
            popUpTo(navController.graph.findStartDestination().id) { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
    }
)
```

### Patient List

```kotlin
LazyColumn {
    items(patients) { patient ->
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .clickable { navController.navigate(PatientDetail(patient.id)) }
        ) {
            Text(patient.name)
            Text("${patient.age} سال")
        }
    }
}
```

### Detail Screen

```kotlin
@Composable
fun PatientDetailScreen(navController: NavHostController, patientId: Int) {
    val patient = patients.find { it.id == patientId }
    // show patient details
}
```

---

## بخش ۴ — Best Practices

| Practice | Implementation |
|---|---|
| State preservation | `saveState`/`restoreState` در navigate |
| Type-safe routes | `@Serializable` objects/data classes |
| Lazy lists | `LazyColumn` برای long lists |
| Scaffold | `Scaffold` برای app structure |
| Persian text | `Text` با Persian strings |

---

## بخش ۵ — Extensions

### Search

```kotlin
var searchQuery by remember { mutableStateOf("") }
val filtered = patients.filter { it.name.contains(searchQuery) }
```

### Edit Patient

```kotlin
@Serializable
data class EditPatient(val patientId: Int)

composable<EditPatient> { backStackEntry ->
    val edit = backStackEntry.toRoute<EditPatient>()
    EditPatientScreen(navController, edit.patientId)
}
```

### Nested Graphs

```kotlin
navigation<SettingsGraph>(startDestination = Settings) {
    composable<Settings> { SettingsScreen() }
    composable<Profile> { ProfileScreen() }
}
```

---

## جمع‌بندی

در این جلسه اپ کامل Clinic با Navigation Compose، bottom navigation و type-safe routes را پیاده کردید.

**فاز بعد:** `11-compose-animation-graphics/` — Animation و Graphics

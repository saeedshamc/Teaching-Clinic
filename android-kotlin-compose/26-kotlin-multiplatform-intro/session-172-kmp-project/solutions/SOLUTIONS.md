# راه‌حل تمرین‌های جلسهٔ ۱۷۲

## آسان
```kotlin
var query by remember { mutableStateOf("") }
val filtered = patients.filter { it.name.contains(query, ignoreCase = true) }
OutlinedTextField(value = query, onValueChange = { query = it }, label = { Text("Search") })
items(filtered) { ... }
```

## متوسط
```kotlin
// commonMain
expect class PatientRepository {
    fun all(): List<Patient>
    fun add(name: String, phone: String): Patient
}
// androidMain: actual با Room DAO
// jvmMain: actual با in-memory MutableList
```
Test:
```kotlin
@Test fun addPatient() {
    val repo = PatientRepository()
    repo.add("Ali", "123")
    assertEquals(3, repo.all().size)
}
```

## سخت
- Navigation CMP: `org.jetbrains.androidx.navigation:navigation-compose` در commonMain + `NavHost`/`composable` routes.
- Ktor:
```kotlin
// commonMain
private val client = HttpClient()
suspend fun fetchPatients(): List<Patient> =
    client.get("https://api.example.com/patients").body()
// با try/catch fallback به repo.all()
```

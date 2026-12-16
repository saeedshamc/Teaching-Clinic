# جلسه ۱۵۲ — پروژه بهینه‌سازی

پروژهٔ نهایی فاز ۱۳ — ترکیب همهٔ الگوهای performance در یک اپ واقعی.

## اهداف یادگیری

- Stable data class برای recomposition skip.
- `key` در `LazyColumn` برای item identity.
- `derivedStateOf` برای filter/sort.
- `remember` برای expensive computation.
- Layout Inspector برای verification.

## پیش‌نیازها

- جلسات ۱۴۸ تا ۱۵۱ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Stable Model

```kotlin
data class PatientRecord(
    val id: Int,
    val name: String,
    val age: Int,
    val room: String
)
```

`val`-only → stable → Compose می‌تواند recomposition را skip کند.

---

## بخش ۲ — derivedStateOf برای Filter

```kotlin
val filtered by remember(query, sortByName) {
    derivedStateOf {
        val base = if (query.isBlank()) patientRecords
        else patientRecords.filter {
            it.name.contains(query, ignoreCase = true) ||
                it.room.contains(query, ignoreCase = true)
        }
        if (sortByName) base.sortedBy { it.name } else base
    }
}
```

فقط وقتی `query` یا `sortByName` تغییر کند recompute می‌شود.

---

## بخش ۳ — key در LazyColumn

```kotlin
items(filtered, key = { it.id }) { patient ->
    OptimizedPatientRow(patient)
}
```

---

## بخش ۴ — remember برای Formatting

```kotlin
@Composable
fun OptimizedPatientRow(patient: PatientRecord) {
    val displayText = remember(patient.id) {
        "${patient.name} — age ${patient.age}, room ${patient.room}"
    }
    Text(displayText)
}
```

---

## بخش ۵ — Verification

Layout Inspector → Show recomposition counts → scroll کنید → ببینید کدام rowها recomposition می‌شوند.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `var` در data class | `val` برای stability |
| بدون `key` | `key = { it.id }` |
| filter در composition | `derivedStateOf` |
| string concat در composition | `remember` |
| بدون profile | Layout Inspector چک کنید |

---

## جمع‌بندی

این پروژه همهٔ الگوهای performance را در یک اپ کامل ترکیب می‌کند — پایان فاز ۱۳.

**فاز بعدی:** `23-security/` — Keystore، EncryptedStorage، Network Security Config.

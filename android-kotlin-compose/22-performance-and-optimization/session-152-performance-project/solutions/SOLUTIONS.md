# راه‌حل تمرین‌های جلسه ۱۵۲

## آسان

```kotlin
items(filtered, key = { it.id }) { patient -> ... }

data class PatientRecord(val id: Int, val name: String, val age: Int, val room: String)
```

## متوسط

```kotlin
val filtered by remember(query, sortByName) {
    derivedStateOf {
        val base = patientRecords.filter { it.name.contains(query) }
        if (sortByName) base.sortedBy { it.name } else base
    }
}
```

```kotlin
val displayText = remember(patient.id) {
    "${patient.name} — age ${patient.age}, room ${patient.room}"
}
```

## سخت

Layout Inspector → Show recomposition counts → ببینید کدام rowها recomposition می‌شوند.

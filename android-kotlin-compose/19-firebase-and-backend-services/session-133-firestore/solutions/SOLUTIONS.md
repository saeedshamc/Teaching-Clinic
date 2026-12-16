# راه‌حل تمرین‌های جلسه ۱۳۳

## آسان

```kotlin
implementation(libs.firebase.firestore)
```

```kotlin
db.collection("patients").add(Patient(name = name, age = 30))
```

## متوسط

```kotlin
db.collection("patients").addSnapshotListener { snapshot, error ->
    val patients = snapshot?.documents?.map { it.toObject(Patient::class.java) }
}
```

```kotlin
db.collection("patients")
    .whereEqualTo("age", 30)
    .get()
    .addOnSuccessListener { /* docs */ }
```

## سخت

```kotlin
db.collection("patients").document(id).update("name", newName)
db.collection("patients").document(id).delete()
```

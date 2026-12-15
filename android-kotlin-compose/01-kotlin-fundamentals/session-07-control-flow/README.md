# جلسه ۷ — کنترل جریان

## اهداف یادگیری

- `if`/`else` به‌عنوان expression را بفهمید.
- `when` را به‌جای `switch` بشناسید.
- `for`، `while`، `do-while` و rangeها را استفاده کنید.
- `break`/`continue` و labeled loop را ببینید.

## پیش‌نیازها

- جلسهٔ ۶ (Null Safety) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — if به‌عنوان Expression

در Kotlin، `if` می‌تواند مقدار برگرداند (مثل ternary در Java):

```kotlin
val max = if (a > b) a else b

val message = if (age >= 18) "Adult" else "Minor"
```

یا بدون else (برای Unit):

```kotlin
if (age >= 18) {
    println("Adult")
} else {
    println("Minor")
}
```

---

## بخش ۲ — when (جایگزین switch)

```kotlin
val day = 3
val name = when (day) {
    1 -> "Saturday"
    2 -> "Sunday"
    3 -> "Monday"
    else -> "Unknown"
}
```

### when با بازه و شرط

```kotlin
when {
    age < 13 -> "Child"
    age < 18 -> "Teenager"
    age < 65 -> "Adult"
    else -> "Senior"
}
```

### when با چند مقدار

```kotlin
when (x) {
    0, 1 -> "Small"
    in 2..10 -> "Medium"
    else -> "Large"
}
```

### when با type check

```kotlin
when (obj) {
    is String -> println("String of length ${obj.length}")
    is Int -> println("Int: $obj")
    else -> println("Other")
}
```

---

## بخش ۳ — حلقه‌ها

### for با range

```kotlin
for (i in 1..5) {          // 1,2,3,4,5
    println(i)
}

for (i in 1 until 5) {     // 1,2,3,4 (بدون 5)
    println(i)
}

for (i in 5 downTo 1) {    // 5,4,3,2,1
    println(i)
}

for (i in 1..10 step 2) {  // 1,3,5,7,9
    println(i)
}
```

### for روی کالکشن

```kotlin
val names = listOf("Ali", "Sara", "Reza")
for (name in names) {
    println(name)
}

// با index
for (i in names.indices) {
    println("$i: ${names[i]}")
}
```

### while و do-while

```kotlin
var i = 0
while (i < 5) {
    println(i)
    i++
}

do {
    println("At least once")
    i--
} while (i > 0)
```

### break و continue

```kotlin
for (i in 1..10) {
    if (i == 3) continue   // ۳ را رد کن
    if (i == 7) break      // در ۷ متوقف شو
    println(i)
}
```

---

## بخش ۴ — return در lambda (label)

```kotlin
listOf(1, 2, 3, 4, 5).forEach lit@{
    if (it == 3) return@lit   // فقط از lambda خارج شو، نه از تابع
    println(it)
}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `for (i in 1 to 5)` | `for (i in 1..5)` یا `1 until 5` |
| `switch` در Kotlin | `when` |
| `1..5` شامل 5 است | `1 until 5` برای 1-4 |
| `if (x) return 1 else return 2` طولانی | `val r = if (x) 1 else 2` |

---

## جمع‌بندی

در این جلسه `if`/`when`، حلقه‌ها و rangeها را یاد گرفتید — کنترل کامل جریان برنامه.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-08-functions/` — توابع

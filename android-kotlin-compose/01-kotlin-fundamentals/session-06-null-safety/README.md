# جلسه ۶ — Null Safety

## اهداف یادگیری

- Nullable typeها (`String?`) را بشناسید.
- Safe call (`?.`)، Elvis (`?:`) و not-null assertion (`!!`) را بفهمید.
- `let` و scope functions را برای null ببینید.
- چرا Kotlin Null Safety دارد و چطور از NPE جلوگیری می‌کند.

## پیش‌نیازها

- جلسهٔ ۵ (متغیرها و انواع) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Nullable Types

در Kotlin، نوع‌ها به‌صورت پیش‌فرض **non-null** هستند — یعنی نمی‌توانند `null` باشند:

```kotlin
val name: String = "Saeed"   // نمی‌تواند null باشد
// val name: String = null   // ❌ خطا
```

برای nullable باید `?` بگذارید:

```kotlin
val name: String? = null    // می‌تواند null باشد
val name2: String? = "Ali"  // یا String
```

این از ابتدا از NullPointerException (NPE) جلوگیری می‌کند.

---

## بخش ۲ — Safe Call (`?.`)

اگر متغیر null باشد، بقیهٔ chain اجرا نمی‌شود و کل عبارت null می‌شود:

```kotlin
val name: String? = null
val length = name?.length    // null (نه crash)
val length2 = "Ali"?.length  // 3 — string template
```

```kotlin
val person: Person? = null
val city = person?.address?.city   // اگر هرکدام null باشند → null
```

---

## بخش ۳ — Elvis Operator (`?:`)

مقدار پیش‌فرض برای null:

```kotlin
val name: String? = null
val displayName = name ?: "Unknown"   // "Unknown"

val length = name?.length ?: 0        // 0 اگر null باشد
```

معادل `name != null ? name : "Unknown"` در Java.

---

## بخش ۴ — Not-Null Assertion (`!!`)

اگر مطمئن هستید null نیست، `!!` بگذارید — ولی **خطرناک** است:

```kotlin
val name: String? = "Saeed"
val length = name!!.length   // 5 — OK

val name2: String? = null
// val length2 = name2!!.length  // ❌ NPE! crash
```

> `!!` را فقط وقتی استفاده کنید که صددرصد مطمئنید null نیست — در غیر این صورت از `?.` یا `?:` استفاده کنید.

---

## بخش ۵ — Safe Cast و Type Check

```kotlin
val obj: Any = "hello"
val str = obj as? String    // safe cast → String? (null اگر نشد)
val str2 = obj as String    // unsafe cast → crash اگر نشد

if (obj is String) {        // type check
    println(obj.length)
}
```

---

## بخش ۶ — let برای Null

```kotlin
val name: String? = "Saeed"
name?.let {                 // فقط اگر null نباشد اجرا می‌شود
    println("Name length: ${it.length}")
}

name?.let { n ->
    println("Hello $n")
}
```

معادل `if (name != null) { ... }` ولی تمیزتر.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `name.length` وقتی `name: String?` | `name?.length` یا `name?.length ?: 0` |
| `name!!.length` بدون اطمینان | `?.` یا `?:` ترجیح دهید |
| `if (name != null)` طولانی | `name?.let { }` یا `?:` |
| `val x: String = null` | `val x: String? = null` |

---

## جمع‌بندی

در این جلسه nullable typeها، safe call، Elvis و `let` را یاد گرفتید — کلید اصلی جلوگیری از crash در Kotlin.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-07-control-flow/` — کنترل جریان

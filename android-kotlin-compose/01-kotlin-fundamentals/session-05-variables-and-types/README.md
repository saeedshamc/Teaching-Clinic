# جلسه ۵ — متغیرها و انواع داده

## اهداف یادگیری

- `val` و `var` را بشناسید و تفاوتشان را درک کنید.
- انواع دادهٔ اصلی Kotlin را بشناسید.
- Type inference و نوع صریح را مقایسه کنید.
- تبدیل نوع (Casting) و Null Safety را ببینید.

## پیش‌نیازها

- جلسهٔ ۴ (Hello World) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — val و var

```kotlin
val name = "Saeed"   // val = immutable (مثل final) — نمی‌توان عوضش کرد
var age = 30         // var = mutable — می‌توان تغییر داد
```

قانون: **پیش‌فرض `val` استفاده کنید**؛ فقط وقتی نیاز به تغییر دارید `var` بگذارید.

```kotlin
val x = 10
// x = 20  // ❌ خطا: Val cannot be reassigned

var y = 10
y = 20     // ✅ OK
```

---

## بخش ۲ — انواع دادهٔ اصلی

| نوع | مثال | توضیح |
|---|---|---|
| `Int` | `42` | عدد صحیح ۳۲ بیتی |
| `Long` | `42L` | عدد صحیح ۶۴ بیتی |
| `Double` | `3.14` | اعشاری دقت بالا |
| `Float` | `3.14f` | اعشاری دقت پایین |
| `Boolean` | `true` | درست/غلط |
| `Char` | `'A'` | یک کاراکتر |
| `String` | `"hello"` | رشته |
| `Byte`, `Short` | `1`, `2` | اعداد کوچک |

### مثال

```kotlin
val i: Int = 42
val l: Long = 42L
val d: Double = 3.14159
val f: Float = 3.14f
val b: Boolean = true
val c: Char = 'A'
val s: String = "Hello"
```

---

## بخش ۳ — Type Inference

Kotlin نوع را از مقدار حدس می‌زند — لازم نیست بنویسید:

```kotlin
val age = 30        // Int (حدس زده شد)
val name = "Saeed"  // String
val pi = 3.14       // Double
```

اما اگر بخواهید صریح بنویسید:

```kotlin
val age: Int = 30
val name: String = "Saeed"
```

> وقتی نوع از context مشخص نیست (مثلاً `val x = null`) باید صریح بنویسید: `val x: String? = null`

---

## بخش ۴ — تبدیل نوع

Kotlin تبدیل خودکار بین اعداد انجام نمی‌دهد:

```kotlin
val i = 42
// val d = i + 0.5  // ❌ خطا: type mismatch

val d = i.toDouble() + 0.5   // ✅ صریح
val l = i.toLong()
val s = i.toString()
```

برای String:

```kotlin
val num = 42
val str = num.toString()   // "42"
val back = str.toInt()     // 42
```

---

## بخش ۵ — Template String

```kotlin
val name = "Saeed"
val age = 30
println("Name: $name, Age: $age")           // $name
println("Name: ${name.uppercase()}, Age: ${age + 1}")  // ${expression}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `var name = "Saeed"` | `val name = "Saeed"` (اگر تغییر نمی‌کند) |
| `val age: int = 30` | `val age: Int = 30` (case-sensitive) |
| `val d = i + 0.5` | `val d = i.toDouble() + 0.5` |
| `val c = 'A'` برای String | `val c: Char = 'A'` یا `val s = "A"` |
| `println("Age: " + age)` | `println("Age: $age")` (template بهتر است) |

---

## جمع‌بندی

در این جلسه `val`/`var`، انواع داده، type inference و تبدیل نوع را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-06-null-safety/` — Null Safety

# جلسه ۱۲ — کتابخانه استاندارد و ابزارها

## اهداف یادگیری

- توابع utility پرکاربرد Kotlin stdlib را بشناسید.
- `require`, `check`, `TODO` را بفهمید.
- `repeat`, `let`, `apply`, `also` را ببینید.
- `lazy` و `by lazy` را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۱۱ (Exception و I/O) کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — توابع Utility

```kotlin
// require — پیش‌شرط (IllegalArgumentException)
fun divide(a: Int, b: Int): Int {
    require(b != 0) { "Cannot divide by zero" }
    return a / b
}

// check — بررسی وضعیت (IllegalStateException)
fun pop(list: MutableList<Int>): Int {
    check(list.isNotEmpty()) { "List is empty" }
    return list.removeAt(list.size - 1)
}

// TODO — برای پیاده‌سازی بعدی
fun futureFeature() {
    TODO("Implement this later")
}
```

---

## بخش ۲ — repeat

```kotlin
repeat(5) { i ->
    println("Iteration $i")
}
// 0,1,2,3,4
```

---

## بخش ۳ — Scope Functions

### let — transform با null safety

```kotlin
val name: String? = "Saeed"
val length = name?.let { it.length } ?: 0
```

### apply — پیکربندی object

```kotlin
val sb = StringBuilder().apply {
    append("Hello")
    append(" ")
    append("World")
}
// sb = "Hello World"
```

### also — side effect

```kotlin
val list = mutableListOf(1, 2, 3).also {
    println("List created: $it")
}
```

### run — اجرا روی receiver

```kotlin
val result = "hello".run {
    this.uppercase() + "!"
}
// "HELLO!"
```

---

## بخش ۴ — Lazy

```kotlin
val expensiveValue by lazy {
    println("Computing...")
    42
}

println("Before access")
println(expensiveValue)  // "Computing..." فقط یک بار چاپ می‌شود
println(expensiveValue)  // cached
```

برای singleton:

```kotlin
object Database {
    val instance by lazy { Database() }
}
```

---

## بخش ۵ — with

```kotlin
with(StringBuilder()) {
    append("Hello")
    append(" ")
    append("World")
    toString()
}
```

معادل `apply` ولی بدون برگرداندن receiver.

---

## بخش ۶ — measureTimeMillis

```kotlin
val time = measureTimeMillis {
    // code to measure
    repeat(1000000) { }
}
println("Took $time ms")
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `if (x == null) throw` طولانی | `requireNotNull(x)` یا `checkNotNull` |
| `for (i in 1..5)` برای repeat | `repeat(5) { }` |
| `val x = expensive()` که همیشه اجرا می‌شود | `by lazy` برای محاسبهٔ تنبل |
| `let` برای null safety | `?.let` روی nullable |

---

## جمع‌بندی

در این جلسه require/check/TODO، repeat، scope functions، lazy و measureTimeMillis را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-13-console-project/` — پروژه کنسولی

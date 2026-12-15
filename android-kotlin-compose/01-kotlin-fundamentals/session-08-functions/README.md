# جلسه ۸ — توابع

## اهداف یادگیری

- تعریف و فراخوانی توابع را یاد بگیرید.
- پارامترهای پیش‌فرض، نام‌دار و `vararg` را بشناسید.
- توابع expression-body و block-body را مقایسه کنید.
- توابع top-level، member و extension را ببینید.

## پیش‌نیازها

- جلسهٔ ۷ (کنترل جریان) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — تعریف تابع

```kotlin
fun greet() {
    println("Hello!")
}

fun add(a: Int, b: Int): Int {
    return a + b
}
```

- `fun` → کلمهٔ کلیدی تابع
- نام → `greet`, `add`
- پارامترها → `a: Int, b: Int` (type بعد از `:`)
- نوع برگشتی → بعد از `)` و قبل از `{` — `: Int`
- اگر نوع برگشتی `Unit` باشد می‌توانید حذفش کنید

---

## بخش ۲ — فراخوانی

```kotlin
fun main() {
    greet()              // بدون آرگومان
    val result = add(3, 5)  // با آرگومان
    println(result)         // 8
}
```

---

## بخش ۳ — Expression Body

برای توابع کوتاه، `=` بگذارید — `return` لازم نیست:

```kotlin
fun add(a: Int, b: Int) = a + b        // Int
fun greet(name: String) = println("Hi $name")  // Unit
```

معادل:

```kotlin
fun add(a: Int, b: Int): Int {
    return a + b
}
```

---

## بخش ۴ — پارامترهای پیش‌فرض

```kotlin
fun greet(name: String = "Guest") {
    println("Hello, $name!")
}

greet()           // Hello, Guest!
greet("Saeed")    // Hello, Saeed!
greet(name = "Ali")  // Hello, Ali!
```

---

## بخش ۵ — Named Arguments

ترتیب پارامترها را عوض کنید با نام:

```kotlin
fun createUser(name: String, age: Int, city: String) { ... }

createUser(city = "Tehran", name = "Saeed", age = 30)
```

---

## بخش ۶ — Vararg (Variadic)

تعداد نامشخص آرگومان:

```kotlin
fun printAll(vararg items: String) {
    for (item in items) println(item)
}

printAll("a", "b", "c")        // هر تعداد
printAll("only one")
printAll()                    // هیچ‌کدام
```

یا با type دیگر:

```kotlin
fun sum(vararg numbers: Int): Int = numbers.sum()
sum(1, 2, 3, 4)  // 10
```

---

## بخش ۷ — چند نوع برگرداندن

```kotlin
fun minMax(a: Int, b: Int): Pair<Int, Int> {
    return if (a < b) Pair(a, b) else Pair(b, a)
}

val (min, max) = minMax(10, 5)   // destructuring
println("Min: $min, Max: $max")
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `fun add(a, b)` بدون type | `fun add(a: Int, b: Int)` |
| `return` در expression body | `fun add(a: Int, b: Int) = a + b` |
| `greet(name = "x")` بدون نام پارامتر | نام پارامتر را دقیق بنویسید |
| `vararg` بدون type | `vararg items: String` |

---

## جمع‌بندی

در این جلسه توابع، expression body، پارامترهای پیش‌فرض، named arguments و vararg را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-09-strings-and-templates/` — رشته‌ها و Template

# جلسه ۲۴ — Lambda و Higher-Order Functions

## اهداف یادگیری

- Lambda expression syntax (`{ x -> ... }`) را بشناسید.
- Function type (`(Int) -> Int`) را بفهمید.
- Higher-order function (تابعی که تابع می‌گیرد) را ببینید.
- `it` و named lambda parameter.
- Trailing lambda syntax.

## پیش‌نیازها

- جلسهٔ ۲۳ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — Lambda Syntax

```kotlin
val sum = { a: Int, b: Int -> a + b }
println(sum(3, 4))   // 7

// بدون type (حدس زده می‌شود)
val double = { x: Int -> x * 2 }

// با it (تک پارامتر)
val square = { it * it }
println(square(5))   // 25
```

قوانین:
- `{ params -> body }` — اگر فقط یک پارامتر، `it` خودکار است
- اگر بدون پارامتر: `{ println("Hi") }`
- آخرین expression برگردانده می‌شود

---

## بخش ۲ — Function Type

```kotlin
val add: (Int, Int) -> Int = { a, b -> a + b }
val greet: (String) -> Unit = { name -> println("Hello $name") }
val noParams: () -> Int = { 42 }
val nullable: ((Int) -> Int)? = null
```

Function type syntax: `(ParamTypes) -> ReturnType`

---

## بخش ۳ — Higher-Order Function

تابعی که تابع به‌عنوان پارامتر می‌گیرد یا برمی‌گرداند:

```kotlin
fun operate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
    return operation(a, b)
}

val result = operate(5, 3) { x, y -> x + y }   // trailing lambda
println(result)   // 8
```

### Trailing Lambda

اگر آخرین پارامتر lambda باشد، خارج از پرانتز می‌آید:

```kotlin
// این دو معادل هستند:
operate(5, 3, { x, y -> x + y })
operate(5, 3) { x, y -> x + y }
```

---

## بخش ۴ — Function به‌عنوان Return

```kotlin
fun multiplier(factor: Int): (Int) -> Int {
    return { x -> x * factor }
}

val double = multiplier(2)
val triple = multiplier(3)
println(double(5))   // 10
println(triple(5))   // 15
```

این closure است — lambda به `factor` دسترسی دارد.

---

## بخش ۵ — let/run/apply به‌عنوان HOF

```kotlin
// let — inline function با lambda
val result = "hello".let { it.uppercase() }

// map/filter — HOF روی کالکشن
val doubled = listOf(1, 2, 3).map { it * 2 }
```

---

## بخش ۶ — Named Lambda Parameters

```kotlin
listOf(1, 2, 3).forEach { number ->
    println("Number: $number")
}

// یا بدون نام — it
listOf(1, 2, 3).forEach {
    println("Number: $it")
}
```

وقتی lambda پیچیده است، نام بدهید برای خوانایی.

---

## بخش ۷ — Function Reference

```kotlin
fun isEven(x: Int) = x % 2 == 0

val predicate: (Int) -> Boolean = ::isEven   // function reference
val filtered = listOf(1, 2, 3, 4).filter(::isEven)

// یا lambda
val filtered2 = listOf(1, 2, 3, 4).filter { it % 2 == 0 }
```

`::functionName` به function reference می‌دهد.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `{ x, y -> x + y }` برای تک پارامتر | `{ it + 1 }` برای تک پارامتر |
| lambda بدون return type | آخرین expression خودکار return است |
| `it` در lambda چند پارامتر | باید نام بدهید |
| function reference بدون `::` | `::functionName` |

---

## جمع‌بندی

در این جلسه lambda syntax، function type، higher-order function، trailing lambda و function reference را یاد گرفتید.

**جلسهٔ بعد:** `03-kotlin-collections-functional/session-25-sequences/` — Sequence

# جلسه ۱۰ — کالکشن‌های پایه

## اهداف یادرسی

- `List`، `Set`، `Map` و Pair/Triple را بشناسید.
- Mutable و Read-only کالکشن‌ها را تفکیک کنید.
- توابع پرکاربرد کالکشن (`map`, `filter`, `forEach`) را ببینید.
- `toList`, `toSet`, `toMap` برای تبدیل را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۹ (رشته‌ها) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — List

```kotlin
val numbers = listOf(1, 2, 3, 4, 5)      // read-only List<Int>
val mutable = mutableListOf(1, 2, 3)       // MutableList<Int>

numbers[0]        // 1
numbers.size      // 5
numbers.contains(3)  // true
numbers.first()   // 1
numbers.last()    // 5
```

افزودن/حذف در MutableList:

```kotlin
mutable.add(4)        // [1,2,3,4]
mutable.add(0, 0)     // [0,1,2,3,4] — insert at index
mutable.remove(2)     // [0,1,3,4]
mutable.removeAt(0)   // [1,3,4]
mutable[1] = 99       // [1,99,4]
```

---

## بخش ۲ — Set

بدون تکرار:

```kotlin
val set = setOf(1, 2, 2, 3, 3)   // {1, 2, 3}
val mutableSet = mutableSetOf(1, 2)
mutableSet.add(3)   // {1, 2, 3}
mutableSet.add(2)   // هنوز {1, 2, 3} — تکرار نمی‌شود
```

---

## بخش ۳ — Map

جفت کلید-مقدار:

```kotlin
val map = mapOf("name" to "Saeed", "age" to 30)
val mutableMap = mutableMapOf<String, Int>()
mutableMap["x"] = 1   // put
mutableMap["y"] = 2

map["name"]        // "Saeed"
map["missing"]     // null
map.keys           // [name, age]
map.values         // [Saeed, 30]
map.entries        // [(name, Saeed), (age, 30)]
mutableMap.remove("x")
mutableMap.containsKey("y")  // true
```

---

## بخش ۴ — Pair و Triple

```kotlin
val pair = Pair("name", "Saeed")
pair.first   // "name"
pair.second  // "Saeed"

val triple = Triple(1, "one", true)
triple.first; triple.second; triple.third

// destructuring
val (a, b) = Pair(10, 20)
val (x, y, z) = Triple(1, 2, 3)
```

---

## بخش ۵ — توابع پرکاربرد

```kotlin
val nums = listOf(1, 2, 3, 4, 5)

nums.map { it * 2 }              // [2,4,6,8,10]
nums.filter { it % 2 == 0 }      // [2,4]
nums.forEach { println(it) }
nums.firstOrNull { it > 3 }      // 4
nums.any { it > 4 }              // true
nums.all { it > 0 }              // true
nums.none { it < 0 }             // true
nums.count { it % 2 == 0 }       // 2
nums.sum()                       // 15
nums.sorted()                    // [1,2,3,4,5]
nums.sortedDescending()          // [5,4,3,2,1]
nums.reversed()                  // [5,4,3,2,1]
nums.distinct()                  // حذف تکراری‌ها
nums.take(3)                     // [1,2,3]
nums.drop(2)                     // [3,4,5]
nums.find { it > 3 }             // 4 (اولین)
nums.maxOrNull()                 // 5
nums.minOrNull()                 // 1
```

---

## بخش ۶ — تبدیل کالکشن

```kotlin
val list = listOf(1, 2, 2, 3)
list.toSet()           // {1,2,3}
list.toMutableList()   // [1,2,2,3]

val pairs = listOf("a" to 1, "b" to 2)
pairs.toMap()          // {a=1, b=2}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `listOf(...).add(x)` | `mutableListOf` برای افزودن |
| `list[5]` بدون چک | `getOrNull(5)` یا `getOrElse` |
| `map["key"]` برای مقدار non-null | `map["key"] ?: default` یا `getValue` |
| `for (i in 0..list.size)` | `for (item in list)` یا `indices` |

---

## جمع‌بندی

در این جلسه List/Set/Map، Pair/Triple و توابع پرکاربرد کالکشن را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-11-exceptions-io/` — Exception و I/O

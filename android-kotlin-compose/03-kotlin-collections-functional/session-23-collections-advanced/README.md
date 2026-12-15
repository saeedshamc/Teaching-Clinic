# جلسه ۲۳ — کالکشن‌های پیشرفته

## اهداف یادگیری

- توابع پیشرفتهٔ کالکشن را بشناسید: `fold`, `reduce`, `groupBy`, `partition`, `zip`, `flatMap`.
- `associate`, `associateBy`, `groupingBy` را ببینید.
- تفاوت `map` و `flatMap` را بفهمید.
- Performance considerations برای کالکشن‌های بزرگ.

## پیش‌نیازها

- فاز ۱ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — fold و reduce

### fold — accumulator با مقدار اولیه

```kotlin
val nums = listOf(1, 2, 3, 4, 5)

val sum = nums.fold(0) { acc, num -> acc + num }   // 15
val product = nums.fold(1) { acc, num -> acc * num } // 120
val string = nums.fold("") { acc, num -> "$acc$num " } // "1 2 3 4 5 "
```

`fold` امضای `(acc, item) -> newAcc` دارد — accumulator و آیتم فعلی.

### reduce — بدون مقدار اولیه (اولین آیتم accumulator است)

```kotlin
val sum = nums.reduce { acc, num -> acc + num }   // 15
//nums.reduce { acc, num -> acc + num }   // خطا: empty list
```

برای empty list از `reduceOrNull` یا `fold(0)` استفاده کنید.

---

## بخش ۲ — groupBy و partition

### groupBy — گروه‌بندی بر اساس key

```kotlin
data class Person(val name: String, val age: Int)
val people = listOf(
    Person("Ali", 25), Person("Sara", 30), Person("Reza", 25), Person("Maryam", 35)
)

val byAge = people.groupBy { it.age }
// {25=[Ali, Reza], 30=[Sara], 35=[Maryam]}

val byAgeGroup = people.groupBy { it.age / 10 * 10 }
// {20=[Ali, Reza], 30=[Sara, Maryam]}
```

### partition — تقسیم به دو گروه

```kotlin
val (adults, minors) = people.partition { it.age >= 18 }
// adults = [همه]، minors = []

val (evens, odds) = listOf(1,2,3,4,5).partition { it % 2 == 0 }
// evens=[2,4], odds=[1,3,5]
```

---

## بخش ۳ — flatMap و mapNotNull

### flatMap — map + flatten

```kotlin
val lists = listOf(listOf(1, 2), listOf(3, 4), listOf(5))
val flat = lists.flatMap { it }   // [1,2,3,4,5]

val people = listOf(Person("Ali", listOf("a@x.com", "b@x.com")), ...)
val emails = people.flatMap { it.emails }   // همهٔ ایمیل‌ها در یک لیست
```

### mapNotNull — map + حذف null

```kotlin
val strings = listOf("1", "abc", "3", "def", "5")
val numbers = strings.mapNotNull { it.toIntOrNull() }   // [1, 3, 5]
```

---

## بخش ۴ — zip و unzip

```kotlin
val names = listOf("Ali", "Sara", "Reza")
val ages = listOf(25, 30, 28)

val combined = names.zip(ages)   // [(Ali, 25), (Sara, 30), (Reza, 28)]
val (n, a) = combined[0]         // destructuring Pair

val (names2, ages2) = combined.unzip()   // برعکس zip
```

---

## بخش ۵ — associate و associateBy

```kotlin
data class User(val id: Int, val name: String)
val users = listOf(User(1, "Ali"), User(2, "Sara"))

// List<Pair> به Map
val map = listOf("a" to 1, "b" to 2).associate { it }
// {a=1, b=2}

// List<User> به Map<Id, User>
val byId = users.associateBy { it.id }
// {1=User(1,Ali), 2=User(2,Sara)}

// List<User> به Map<Id, Name>
val nameById = users.associate { it.id to it.name }
// {1="Ali", 2="Sara"}
```

---

## بخش ۶ — groupingBy

```kotlin
val people = listOf(Person("Ali", 25), Person("Sara", 30), Person("Reza", 25))

// شبیه groupBy ولی با aggregate
val countByAge = people.groupingBy { it.age }.eachCount()
// {25=2, 30=1}

val sumByAge = people.groupingBy { it.age }.fold(0) { acc, p -> acc + p.age }
// {25=50, 30=30}
```

---

## بخش ۷ — Performance: Sequence

برای کالکشن‌های بزرگ، `asSequence()` برای lazy evaluation:

```kotlin
val result = (1..1000000)
    .asSequence()          // lazy — بدون ساخت لیست‌های میانی
    .filter { it % 2 == 0 }
    .map { it * it }
    .take(10)
    .toList()
```

بدون sequence، `filter` و `map` دو لیست میانی می‌سازند — برای ۱ میلیون آیتم حافظه 많이 می‌گیرد.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `map` سپس `flatten` | `flatMap` مستقیم |
| `filter` سپس `map` برای بزرگ | `asSequence()` |
| `groupBy` برای count | `groupingBy().eachCount()` سریع‌تر |
| `reduce` روی empty | `reduceOrNull` یا `fold(0)` |

---

## جمع‌بندی

در این جلسه fold/reduce، groupBy/partition، flatMap، zip، associate و sequence را یاد گرفتید.

**جلسهٔ بعد:** `03-kotlin-collections-functional/session-24-lambdas-hof/` — Lambda و Higher-Order

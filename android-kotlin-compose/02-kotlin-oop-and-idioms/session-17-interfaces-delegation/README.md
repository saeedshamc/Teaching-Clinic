# جلسه ۱۷ — Interface و Delegation

## اهداف یادگیری

- `interface` و `abstract class` را مقایسه کنید.
- `by` delegation برای interface را بشناسید.
- Default method در interface را ببینید.
- 언제 interface و کی abstract class؟

## پیش‌نیازها

- جلسهٔ ۱۶ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — Interface

```kotlin
interface Greeter {
    fun greet(): String
    fun farewell() = "Goodbye"   // default method — Kotlin 1.2+
}

class EnglishGreeter : Greeter {
    override fun greet() = "Hello"
    // farewell را override نمی‌کنیم — default دارد
}

class PersianGreeter : Greeter {
    override fun greet() = "سلام"
    override fun farewell() = "خداحافظ"
}
```

یک class می‌تواند چند interface را implement کند:

```kotlin
interface Flyable { fun fly() }
interface Swimmable { fun swim() }

class Duck : Flyable, Swimmable {
    override fun fly() = println("Duck flying")
    override fun swim() = println("Duck swimming")
}
```

---

## بخش ۲ — Abstract Class

```kotlin
abstract class Animal {
    abstract fun sound(): String    // بدون بدنه — باید override شود
    open fun describe() = "I am an animal"  // می‌تواند override شود
}

class Dog : Animal() {
    override fun sound() = "Woof"
    override fun describe() = "I am a dog"
}
```

تفاوت با interface:
- abstract class می‌تواند state (property) و constructor داشته باشد
- فقط یک abstract class می‌توانید extend کنید (single inheritance)
- interface فقط contract است — بدون state (تا Kotlin 1.x؛ الان interface می‌تواند property داشته باشد ولی بدون backing field)

---

## بخش ۳ — Delegation با `by`

به‌جای نوشتن همهٔ متدها، به object دیگری delegate کنید:

```kotlin
interface Repository {
    fun find(id: Int): String?
    fun save(item: String)
    fun delete(id: Int)
}

class DatabaseRepository : Repository {
    override fun find(id: Int) = "Found $id"
    override fun save(item: String) = println("Saved: $item")
    override fun delete(id: Int) = println("Deleted $id")
}

// بدون delegation — باید همه را بنویسیم
class LoggingRepository(private val repo: Repository) : Repository {
    override fun find(id: Int): String? {
        println("Finding $id")
        return repo.find(id)
    }
    override fun save(item: String) {
        println("Saving $item")
        repo.save(item)
    }
    override fun delete(id: Int) {
        println("Deleting $id")
        repo.delete(id)
    }
}

// با delegation — فقط متدهایی که می‌خواهید تغییر دهید
class LoggingRepository2(private val repo: Repository) : Repository by repo {
    override fun save(item: String) {
        println("Saving $item")
        repo.save(item)
    }
    // find و delete خودکار delegate می‌شوند
}
```

`Repository by repo` یعنی همهٔ متدهای Repository به `repo` delegate می‌شوند — فقط `save` را override کردیم.

---

## بخش ۴ — Delegation برای Property

قبلاً دیدیم (`by lazy`, `by map`). حالا برای interface:

```kotlin
interface NameProvider { val name: String }

class Person(override val name: String) : NameProvider

class Employee(override val name: String, val id: Int) : NameProvider
```

---

## بخش ۵ — Composition vs Inheritance

```kotlin
// Composition (ترجیح داده می‌شود)
class Car {
    private val engine = Engine()
    fun start() = engine.start()
}

// Delegation — برای interface
class ElectricCar(engine: Engine) : Car by engine { ... }
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| interface با state (backing field) | interface فقط contract؛ state در class |
| abstract class برای همه چیز | interface برای contract، abstract برای shared code |
| delegation بدون `by` | `Interface by delegate` کوتاه‌تر است |
| چند inheritance از class | Kotlin اجازه نمی‌دهد — از interface استفاده کنید |

---

## جمع‌بندی

در این جلسه interface، abstract class، default method و delegation با `by` را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-18-generics/` — Generics

# راه‌حل تمرین‌های جلسه ۴

## آسان

### ۱. Hello You
```kotlin
fun main() {
    println("Hello, Saeed!")
}
```

### ۲. سه خط
```kotlin
fun main() {
    println("Line 1")
    println("Line 2")
    println("Line 3")
}
```

### ۳. print vs println
```kotlin
fun main() {
    print("A")   // بدون newline
    print("B")   // B در همان خط A چاپ می‌شود
    println("C") // C + newline
}
// خروجی: ABC\n
```

## متوسط

### ۴. چند متغیر
```kotlin
fun main() {
    val name = "Saeed"
    val age = 30
    println("I am $name and I am $age years old.")
}
```

### ۵. KDoc
```kotlin
/**
 * Prints a greeting for the given name.
 * @param name the name to greet
 */
fun greet(name: String) {
    println("Hello, $name!")
}
```

## سخت

### ۶. فایل دوم
`Utils.kt`:
```kotlin
fun shout(s: String) = s.uppercase()
```
`Main.kt`:
```kotlin
fun main() {
    println(shout("hello")) // HELLO
}
```

### ۷. کامپایل دستی
```bash
kotlinc Main.kt Utils.kt -include-runtime -d app.jar
java -jar app.jar
```
خروجی باید با `./gradlew run` یکسان باشد.

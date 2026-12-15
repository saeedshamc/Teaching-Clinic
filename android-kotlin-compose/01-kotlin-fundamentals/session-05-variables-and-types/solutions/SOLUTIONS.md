# راه‌حل تمرین‌های جلسه ۵

## آسان

### ۱ و ۲ و ۳
```kotlin
fun main() {
    val a = 10; val b = 20; val c = "hello"
    var x = 1; var y = 2
    val name = "Saeed"; val age = 30
    println("Name: $name, Age: $age")
    println("x=$x, y=$y, a=$a, b=$b, c=$c")
}
```

## متوسط

### ۴. تبدیل نوع
```kotlin
val i = 42
val d = i.toDouble()
val s = i.toString()
val back = s.toInt()
println("$d, $s, $back")
```

### ۵. Type inference
```kotlin
val num = 100
val text = "hello"
val flag = true
println(num::class.simpleName)   // Int
println(text::class.simpleName)  // String
println(flag::class.simpleName)  // Boolean
```

## سخت

### ۶. مساحت دایره
```kotlin
val radius = 5.0
val area = Math.PI * radius * radius
println("Area: $area")  // 78.53981633974483
```

### ۷. خطای آگاهانه
```kotlin
val x = 10
x = 20  // ❌ Val cannot be reassigned
```
پیام خطا: `Val cannot be reassigned` — این ثابت می‌کند `val` immutable است.

fun main() {
    // if به‌عنوان expression
    val a = 10; val b = 20
    val max = if (a > b) a else b
    println("Max: $max")

    val age = 25
    val category = if (age < 18) "Minor" else "Adult"
    println("Category: $category")

    // when با مقدار
    val day = 3
    val dayName = when (day) {
        1 -> "Saturday"; 2 -> "Sunday"; 3 -> "Monday"
        4 -> "Tuesday"; 5 -> "Wednesday"; 6 -> "Thursday"; 7 -> "Friday"
        else -> "Unknown"
    }
    println("Day $day is $dayName")

    // when بدون subject
    val grade = when {
        age < 13 -> "Child"
        age < 18 -> "Teenager"
        else -> "Adult"
    }
    println("Grade: $grade")

    // when با چند مقدار و بازه
    val x = 5
    when (x) {
        0, 1 -> println("Small")
        in 2..10 -> println("Medium")
        else -> println("Large")
    }

    // when با type
    val obj: Any = "hello"
    when (obj) {
        is String -> println("String len ${obj.length}")
        is Int -> println("Int $obj")
        else -> println("Other")
    }

    // حلقه‌ها
    println("for 1..5:")
    for (i in 1..5) print("$i ")
    println()

    println("for 1 until 5:")
    for (i in 1 until 5) print("$i ")
    println()

    println("for 5 downTo 1:")
    for (i in 5 downTo 1) print("$i ")
    println()

    println("for step 2:")
    for (i in 1..10 step 2) print("$i ")
    println()

    // while
    var count = 0
    while (count < 3) {
        println("count=$count")
        count++
    }

    // break/continue
    println("break/continue:")
    for (i in 1..10) {
        if (i == 3) continue
        if (i == 7) break
        print("$i ")
    }
    println()

    // forEach با label
    listOf(1, 2, 3, 4).forEach lit@{
        if (it == 3) return@lit
        print("$it ")
    }
    println()
}

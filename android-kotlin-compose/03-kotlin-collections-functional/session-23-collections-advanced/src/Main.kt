data class Person(val name: String, val age: Int, val emails: List<String> = emptyList())

fun main() {
    val nums = listOf(1, 2, 3, 4, 5)

    // fold
    println("Sum (fold): ${nums.fold(0) { acc, n -> acc + n }}")
    println("Product: ${nums.fold(1) { acc, n -> acc * n }}")
    println("Concat: ${nums.fold("") { acc, n -> "$acc$n " }}")

    // reduce
    println("Sum (reduce): ${nums.reduce { acc, n -> acc + n }}")
    println("Max: ${nums.reduce { a, b -> if (a > b) a else b }}")

    // groupBy
    val people = listOf(
        Person("Ali", 25, listOf("ali@x.com")),
        Person("Sara", 30, listOf("sara@x.com", "s@x.com")),
        Person("Reza", 25, listOf("reza@x.com")),
        Person("Maryam", 35)
    )
    val byAge = people.groupBy { it.age }
    println("By age: ${byAge.keys}")
    byAge.forEach { (age, list) -> println("  $age: ${list.map { it.name }}") }

    // partition
    val (adults, minors) = people.partition { it.age >= 30 }
    println("Adults: ${adults.map { it.name }}, Minors: ${minors.map { it.name }}")

    // flatMap
    val allEmails = people.flatMap { it.emails }
    println("All emails: $allEmails")

    // mapNotNull
    val strings = listOf("1", "abc", "3", "def")
    println("Numbers: ${strings.mapNotNull { it.toIntOrNull() }}")

    // zip
    val names = listOf("Ali", "Sara", "Reza")
    val ages = listOf(25, 30, 28)
    val combined = names.zip(ages)
    println("Zipped: $combined")
    val (n, a) = combined[0]
    println("First: $n is $a")

    // associate
    val users = listOf(Person("Ali", 25), Person("Sara", 30))
    val nameByAge = users.associate { it.age to it.name }
    println("Name by age: $nameByAge")

    // groupingBy
    val countByAge = people.groupingBy { it.age }.eachCount()
    println("Count by age: $countByAge")

    // sequence — performance
    val result = (1..1000000).asSequence()
        .filter { it % 2 == 0 }
        .map { it * it }
        .take(5)
        .toList()
    println("Sequence result: $result")
}

fun process(data: List<Int>, vararg operations: (Int) -> Int): List<Int> {
    var result = data
    for (op in operations) {
        result = result.map(op)
    }
    return result
}

fun pipeline(vararg steps: (List<Int>) -> List<Int>): (List<Int>) -> List<Int> {
    return { data ->
        var result = data
        for (step in steps) {
            result = step(result)
        }
        result
    }
}

fun main() {
    val data = listOf(1, 2, 3, 4, 5)

    // process با چند عملیات
    val result1 = process(data, { it * 2 }, { it + 1 }, { it - 1 })
    println("Process result: $result1")

    // pipeline با چند step
    val pipe = pipeline(
        { list -> list.filter { it % 2 == 0 } },
        { list -> list.map { it * 10 } },
        { list -> list.sortedDescending() }
    )
    val result2 = pipe(data)
    println("Pipeline result: $result2")

    // function reference
    fun double(x: Int) = x * 2
    fun isEven(x: Int) = x % 2 == 0
    val result3 = process(data, ::double).filter(::isEven)
    println("Filtered: $result3")
}

import kotlin.system.measureTimeMillis

fun isPrime(n: Int): Boolean {
    if (n < 2) return false
    if (n == 2) return true
    if (n % 2 == 0) return false
    var i = 3
    while (i * i <= n) {
        if (n % i == 0) return false
        i += 2
    }
    return true
}

fun primes(): Sequence<Int> = generateSequence(2) { it + 1 }.filter { isPrime(it) }

fun takePrimes(n: Int): List<Int> = primes().take(n).toList()

fun main() {
    println("First 10 primes: ${takePrimes(10)}")

    val time = measureTimeMillis {
        val first100 = takePrimes(100)
        println("First 100 primes: ${first100.take(10)}...")
    }
    println("Took $time ms")
}

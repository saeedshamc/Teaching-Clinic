data class Vector3D(val x: Double, val y: Double, val z: Double) : Comparable<Vector3D> {
    operator fun plus(other: Vector3D) = Vector3D(x + other.x, y + other.y, z + other.z)
    operator fun minus(other: Vector3D) = Vector3D(x - other.x, y - other.y, z - other.z)
    operator fun times(scalar: Double) = Vector3D(x * scalar, y * scalar, z * scalar)
    operator fun div(scalar: Double) = Vector3D(x / scalar, y / scalar, z / scalar)
    operator fun unaryMinus() = Vector3D(-x, -y, -z)
    operator fun get(index: Int) = when (index) {
        0 -> x; 1 -> y; 2 -> z
        else -> throw IndexOutOfBoundsException("Index: $index")
    }

    fun length() = kotlin.math.sqrt(x * x + y * y + z * z)

    override fun compareTo(other: Vector3D) = length().compareTo(other.length())

    override fun toString() = "Vector3D($x, $y, $z)"

    companion object {
        operator fun invoke(x: Double, y: Double) = Vector3D(x, y, 0.0)
        operator fun invoke(list: List<Double>) =
            Vector3D(list[0], list.getOrElse(1) { 0.0 }, list.getOrElse(2) { 0.0 })
    }
}

fun main() {
    val v1 = Vector3D(1.0, 2.0, 3.0)
    val v2 = Vector3D(4.0, 5.0, 6.0)

    println("v1 + v2 = ${v1 + v2}")
    println("v1 - v2 = ${v1 - v2}")
    println("v1 * 2 = ${v1 * 2.0}")
    println("v1 / 2 = ${v1 / 2.0}")
    println("-v1 = ${-v1}")
    println("v1[0] = ${v1[0]}, v1[1] = ${v1[1]}, v1[2] = ${v1[2]}")
    println("v1.length() = ${v1.length()}")
    println("v1 < v2: ${v1 < v2}")

    val v3 = Vector3D(listOf(7.0, 8.0, 9.0))
    println("From list: $v3")

    val v4 = Vector3D(10.0, 20.0)
    println("2D vector: $v4")
}

fun main() {
    val name = "Saeed"
    val age = 30
    val height = 175.0  // cm
    val weight = 70.0   // kg
    val heightM = height / 100.0
    val bmi = weight / (heightM * heightM)
    println("Name: $name, Age: $age")
    println("Height: ${height}cm, Weight: ${weight}kg")
    println("BMI: %.2f".format(bmi))
}

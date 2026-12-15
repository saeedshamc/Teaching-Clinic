class Employee(
    val id: Int,
    val name: String,
    var salary: Double,
    var department: String
) {
    companion object {
        fun create(id: Int, name: String, salary: Double, dept: String) =
            Employee(id, name, salary, dept)
    }

    fun giveRaise(percent: Double) {
        require(percent > 0) { "Percent must be positive" }
        salary *= (1 + percent / 100)
    }

    override fun toString() = "[$id] $name | $department | \$${"%.2f".format(salary)}"
}

object HR {
    private val employees = mutableListOf<Employee>()

    fun add(e: Employee) { employees.add(e) }
    fun remove(id: Int) { employees.removeIf { it.id == id } }
    fun all() = employees.toList()
    fun totalSalary() = employees.sumOf { it.salary }
    fun byDepartment(dept: String) = employees.filter { it.department == dept }
    fun printReport() {
        println("=== Employee Report ===")
        employees.forEach { println(it) }
        println("Total employees: ${employees.size}")
        println("Total salary: \$${"%.2f".format(totalSalary())}")
    }
}

fun main() {
    HR.add(Employee.create(1, "Saeed", 5000.0, "IT"))
    HR.add(Employee.create(2, "Ali", 4000.0, "HR"))
    HR.add(Employee.create(3, "Sara", 6000.0, "IT"))
    HR.all().first().giveRaise(10.0)
    HR.printReport()
}

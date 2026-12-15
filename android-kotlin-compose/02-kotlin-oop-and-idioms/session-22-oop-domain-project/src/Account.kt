abstract class Account(val id: String, val owner: String) {
    var balance: Double = 0.0
        protected set

    abstract fun deposit(amount: Double)
    abstract fun withdraw(amount: Double)

    fun transferTo(target: Account, amount: Double) {
        withdraw(amount)
        target.deposit(amount)
    }

    override fun toString() = "$id ($owner): \$${"%.2f".format(balance)}"
}

class SavingsAccount(id: String, owner: String, val interestRate: Double) : Account(id, owner) {
    override fun deposit(amount: Double) {
        require(amount > 0) { "Amount must be positive" }
        balance += amount
    }
    override fun withdraw(amount: Double) {
        require(amount > 0 && amount <= balance) { "Invalid withdrawal" }
        balance -= amount
    }
    fun addInterest() {
        val interest = balance * interestRate / 100
        balance += interest
        println("Interest added: \$${"%.2f".format(interest)}")
    }
}

class CheckingAccount(id: String, owner: String, private val overdraftLimit: Double) : Account(id, owner) {
    override fun deposit(amount: Double) {
        require(amount > 0) { "Amount must be positive" }
        balance += amount
    }
    override fun withdraw(amount: Double) {
        require(amount > 0) { "Amount must be positive" }
        require(balance - amount >= -overdraftLimit) { "Exceeds overdraft limit" }
        balance -= amount
    }
}

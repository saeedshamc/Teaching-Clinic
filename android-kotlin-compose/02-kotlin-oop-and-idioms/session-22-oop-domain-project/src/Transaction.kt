sealed class Transaction {
    data class Deposit(val amount: Double, val timestamp: Long = System.currentTimeMillis()) : Transaction()
    data class Withdrawal(val amount: Double, val timestamp: Long = System.currentTimeMillis()) : Transaction()
    data class Transfer(val from: String, val to: String, val amount: Double, val timestamp: Long = System.currentTimeMillis()) : Transaction()
}

data class Customer(val id: String, val name: String, val accounts: MutableList<Account> = mutableListOf())

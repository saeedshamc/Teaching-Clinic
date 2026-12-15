fun main() {
    val saeed = Customer("C1", "Saeed")
    val ali = Customer("C2", "Ali")

    val saeedSavings = SavingsAccount("SAV-001", "Saeed", 3.5)
    val saeedChecking = CheckingAccount("CHK-001", "Saeed", 500.0)
    val aliSavings = SavingsAccount("SAV-002", "Ali", 2.0)

    saeed.accounts.addAll(listOf(saeedSavings, saeedChecking))
    ali.accounts.add(aliSavings)

    Bank.createAccount(saeedSavings)
    Bank.createAccount(saeedChecking)
    Bank.createAccount(aliSavings)

    println("\n--- Transactions ---")
    Bank.deposit("SAV-001", 10000.0)
    Bank.transfer("SAV-001", "CHK-001", 2000.0)
    Bank.deposit("SAV-002", 5000.0)
    Bank.withdraw("CHK-001", 500.0)

    println("\n--- Interest ---")
    saeedSavings.addInterest()

    println("\n=== Final Accounts ===")
    Bank.allAccounts().forEach { println(it) }

    println("\n=== Transaction History ===")
    Bank.history().forEach { println(it) }

    println("\nTotal accounts: ${Bank.accountCount()}")
}

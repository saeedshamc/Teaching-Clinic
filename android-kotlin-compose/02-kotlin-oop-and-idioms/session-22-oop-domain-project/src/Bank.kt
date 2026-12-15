object Bank {
    private val accounts = mutableMapOf<String, Account>()
    private val transactions = mutableListOf<Transaction>()

    fun createAccount(account: Account) {
        require(!accounts.containsKey(account.id)) { "Account ${account.id} already exists" }
        accounts[account.id] = account
        println("Account created: ${account.id}")
    }

    fun getAccount(id: String): Account? = accounts[id]

    fun deposit(accountId: String, amount: Double) {
        val account = accounts[accountId] ?: throw IllegalArgumentException("Account not found")
        account.deposit(amount)
        transactions.add(Transaction.Deposit(amount))
    }

    fun withdraw(accountId: String, amount: Double) {
        val account = accounts[accountId] ?: throw IllegalArgumentException("Account not found")
        account.withdraw(amount)
        transactions.add(Transaction.Withdrawal(amount))
    }

    fun transfer(fromId: String, toId: String, amount: Double) {
        val from = accounts[fromId] ?: throw IllegalArgumentException("From account not found")
        val to = accounts[toId] ?: throw IllegalArgumentException("To account not found")
        from.transferTo(to, amount)
        transactions.add(Transaction.Transfer(fromId, toId, amount))
    }

    fun history(): List<Transaction> = transactions.toList()
    fun allAccounts(): List<Account> = accounts.values.toList()
    fun accountCount() = accounts.size
}

# جلسه ۲۲ — پروژه دامنهٔ بانکی

## اهداف یادگیری

- همهٔ مفاهیم OOP را در یک دامنهٔ واقعی ترکیب کنید.
- encapsulation، inheritance، polymorphism، interface، delegation را با هم ببینید.
- یک سیستم بانکی کوچک اما کامل بسازید.
- best practiceهای طراحی دامنه را یاد بگیرید.

## پیش‌نیازها

- جلسات ۱۴ تا ۲۱ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مدل دامنه

```
Account (abstract)
├── SavingsAccount
└── CheckingAccount

Transaction (sealed)
├── Deposit
├── Withdrawal
└── Transfer

Customer
Bank (object — singleton)
```

---

## بخش ۲ — پیاده‌سازی

### Account.kt

```kotlin
abstract class Account(val id: String, val owner: String) {
    var balance: Double = 0.0
        protected set   // فقط subclass می‌تواند تغییر دهد

    abstract fun deposit(amount: Double)
    abstract fun withdraw(amount: Double)

    fun transferTo(target: Account, amount: Double) {
        withdraw(amount)
        target.deposit(amount)
    }

    override fun toString() = "$id ($owner): \$${"%.2f".format(balance)}"
}
```

### SavingsAccount.kt

```kotlin
class SavingsAccount(id: String, owner: String, val interestRate: Double) :
    Account(id, owner) {

    override fun deposit(amount: Double) {
        require(amount > 0)
        balance += amount
    }

    override fun withdraw(amount: Double) {
        require(amount > 0 && amount <= balance)
        balance -= amount
    }

    fun addInterest() {
        val interest = balance * interestRate / 100
        balance += interest
    }
}
```

### CheckingAccount.kt

```kotlin
class CheckingAccount(id: String, owner: String, private val overdraftLimit: Double) :
    Account(id, owner) {

    override fun deposit(amount: Double) {
        require(amount > 0)
        balance += amount
    }

    override fun withdraw(amount: Double) {
        require(amount > 0)
        require(balance - amount >= -overdraftLimit)
        balance -= amount
    }
}
```

### Transaction.kt

```kotlin
sealed class Transaction {
    data class Deposit(val amount: Double, val timestamp: Long) : Transaction()
    data class Withdrawal(val amount: Double, val timestamp: Long) : Transaction()
    data class Transfer(val from: String, val to: String, val amount: Double) : Transaction()
}
```

### Bank.kt

```kotlin
object Bank {
    private val accounts = mutableMapOf<String, Account>()
    private val transactions = mutableListOf<Transaction>()

    fun createAccount(account: Account) {
        require(!accounts.containsKey(account.id)) { "Account ${account.id} exists" }
        accounts[account.id] = account
    }

    fun getAccount(id: String): Account? = accounts[id]

    fun transfer(fromId: String, toId: String, amount: Double) {
        val from = accounts[fromId] ?: throw IllegalArgumentException("Account not found")
        val to = accounts[toId] ?: throw IllegalArgumentException("Account not found")
        from.transferTo(to, amount)
        transactions.add(Transaction.Transfer(fromId, toId, amount))
    }

    fun history(): List<Transaction> = transactions.toList()
    fun allAccounts(): List<Account> = accounts.values.toList()
}
```

### Customer.kt

```kotlin
data class Customer(val id: String, val name: String, val accounts: MutableList<Account> = mutableListOf())
```

---

## بخش ۳ — main.kt

```kotlin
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

    saeedSavings.deposit(10000.0)
    Bank.transfer("SAV-001", "CHK-001", 2000.0)
    aliSavings.deposit(5000.0)
    saeedSavings.addInterest()

    println("=== Accounts ===")
    Bank.allAccounts().forEach { println(it) }
    println("\n=== Transactions ===")
    Bank.history().forEach { println(it) }
}
```

---

## بخش ۴ — چه چیزی یاد گرفتیم

- **Encapsulation**: `balance` با `protected set`
- **Inheritance**: `SavingsAccount` و `CheckingAccount` از `Account`
- **Polymorphism**: `transferTo` روی `Account` abstract
- **Sealed class**: `Transaction` برای تاریخچه
- **Object**: `Bank` به‌عنوان singleton
- **Data class**: `Customer`, `Transaction`
- **Operator overloading**: (در session ۲۱ دیدیم — اینجا می‌توانیم `toString` را اضافه کنیم)

---

## جمع‌بندی

این پروژه همهٔ مفاهیم OOP را در یک دامنهٔ واقعی ترکیب می‌کند — آماده برای فاز بعدی (Collections و Functional).

**فاز بعدی:** فاز ۲ بخش دوم — کالکشن‌های پیشرفته و Functional (جلسات ۲۳–۲۷)

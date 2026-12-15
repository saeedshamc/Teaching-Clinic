# راه‌حل تمرین‌های جلسه ۲۲

## آسان

```kotlin
val acc = SavingsAccount("S1", "Saeed", 3.0)
acc.deposit(1000.0)
acc.withdraw(200.0)
acc.addInterest()
println(acc)  // S1 (Saeed): $815.40
```

## متوسط

### ۴. Overdraft
```kotlin
val checking = CheckingAccount("C1", "Ali", 500.0)
checking.deposit(1000.0)
checking.withdraw(1400.0)  // OK — overdraft 500
checking.withdraw(200.0)   // Error — exceeds overdraft
```

### ۵. Validation
```kotlin
try { acc.deposit(-100.0) } catch (e: IllegalArgumentException) { println(e.message) }
```

## سخت

### ۶. History filter
```kotlin
val recent = Bank.history().filter { it.timestamp > System.currentTimeMillis() - 60000 }
```

### ۷. Report
```kotlin
val total = Bank.allAccounts().sumOf { it.balance }
val avg = total / Bank.accountCount()
println("Total: \$%.2f, Average: \$%.2f".format(total, avg))
```

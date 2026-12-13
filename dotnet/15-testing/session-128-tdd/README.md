# جلسه ۱۲۸ — Test-Driven Development (TDD)

## اهداف یادگیری
- TDD چیست و چرخهٔ آن
- Red-Green-Refactor
- Writing tests first
- TDD benefits
- TDD در عمل با مثال

## پیش‌نیازها
- جلسات ۱۲۳–۱۲۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. TDD چیست؟

Test-Driven Development = write tests BEFORE implementation:

```
RED → Write failing test
GREEN → Write minimal code to pass
REFACTOR → Improve code while keeping tests green
```

## ۲. چرخهٔ TDD

### Step 1: RED — Failing Test

```csharp
[Fact]
public void Deposit_PositiveAmount_IncreasesBalance()
{
    var account = new BankAccount("12345", 100m);
    account.Deposit(50m);
    Assert.Equal(150m, account.Balance);
}
```

→ Run test → FAILS (Deposit doesn't exist yet)

### Step 2: GREEN — Minimal Implementation

```csharp
public void Deposit(decimal amount)
{
    Balance += amount;  // just enough to pass
}
```

→ Run test → PASSES

### Step 3: REFACTOR — Improve

```csharp
public void Deposit(decimal amount)
{
    if (amount <= 0) throw new ArgumentException("Amount must be positive");
    Balance += amount;
}
```

→ Run test → still PASSES + new test for validation

## ۳. TDD Example — BankAccount

```csharp
// Test 1: Constructor
[Fact]
public void Constructor_SetsAccountNumberAndBalance()
{
    var account = new BankAccount("12345", 100m);
    Assert.Equal("12345", account.AccountNumber);
    Assert.Equal(100m, account.Balance);
}

// Test 2: Deposit
[Fact]
public void Deposit_PositiveAmount_IncreasesBalance()
{
    var account = new BankAccount("12345", 100m);
    account.Deposit(50m);
    Assert.Equal(150m, account.Balance);
}

// Test 3: Deposit validation
[Theory]
[InlineData(0)]
[InlineData(-10)]
public void Deposit_NonPositiveAmount_ThrowsException(decimal amount)
{
    var account = new BankAccount("12345");
    Assert.Throws<ArgumentException>(() => account.Deposit(amount));
}

// Test 4: Withdraw
[Fact]
public void Withdraw_SufficientFunds_DecreasesBalance()
{
    var account = new BankAccount("12345", 100m);
    account.Withdraw(30m);
    Assert.Equal(70m, account.Balance);
}

// Test 5: Withdraw insufficient
[Fact]
public void Withdraw_InsufficientFunds_ThrowsException()
{
    var account = new BankAccount("12345", 50m);
    Assert.Throws<InsufficientFundsException>(() => account.Withdraw(100m));
}
```

## ۴. TDD Benefits

- Tests written first = better design
- Every feature has tests
- Confidence to refactor
- Living documentation
- Faster debugging

## ۵. TDD vs Traditional

| Aspect | Traditional | TDD |
|---|---|---|
| Order | Code → Tests | Tests → Code |
| Coverage | Maybe | Always |
| Design | Afterthought | Emergent |
| Bugs | Found later | Found immediately |

## 6. TDD Rules

1. Write only enough code to pass the test
2. Don't write code without a failing test
3. Refactor only when tests are green
4. One test at a time
5. Keep tests simple and focused

## ۷. TDD in Practice

```
Session 1: Write test for Deposit → implement Deposit
Session 2: Write test for Withdraw → implement Withdraw
Session 3: Write test for Transfer → implement Transfer
Session 4: Add edge cases → refactor
```

## 8. When NOT to use TDD

- Exploratory/spike code
- UI/UX prototyping
- One-off scripts
- When requirements are unclear

## 9. پروژهٔ این جلسه

- BankAccount با TDD approach
- Red-Green-Refactor examples
- Comprehensive test coverage
- Edge case handling

## جمع‌بندی
- TDD = tests first, code second
- Red-Green-Refactor cycle
- Every feature starts with a failing test
- Tests guide design
- جلسهٔ بعد: Architecture Patterns

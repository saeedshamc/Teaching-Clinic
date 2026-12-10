# جلسه ۱۸ — Encapsulation (کپسوله‌سازی)

## اهداف یادگیری
- `private`, `protected`, `internal`, `public` را بفهمید
- getter/setter سفارشی بنویسید
- invariant (یکپارچگی داده) را حفظ کنید

## پیش‌نیازها
- جلسهٔ ۱۷

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. سطوح دسترسی

| Modifier | دسترسی |
|---|---|
| `private` | فقط داخل کلاس (پیش‌فرض برای memberها) |
| `protected` | کلاس + ارث‌بران |
| `internal` | داخل همان assembly |
| `public` | همه‌جا |
| `private protected` | ارث‌بران داخل assembly |
| `protected internal` | ارث‌بران یا همان assembly |

## ۲. چرا کپسوله‌سازی؟

```csharp
// بد — فیلد public
class Account { public decimal Balance; }
// هر کسی می‌تواند: account.Balance = -1000;

// خوب — پشت property
class Account
{
    private decimal _balance;
    public decimal Balance => _balance;   // فقط خواندنی بیرون

    public void Deposit(decimal amt)
    {
        if (amt <= 0) throw new ArgumentException("مبلغ نامعتبر");
        _balance += amt;
    }
}
```

## ۳. Getter/Setter سفارشی

```csharp
private string _name = "";
public string Name
{
    get => _name;
    set
    {
        if (string.IsNullOrWhiteSpace(value))
            throw new ArgumentException("نام نمی‌تواند خالی باشد");
        _name = value.Trim();
    }
}
```

## ۴. خواندنی/نوشتنی جداگانه

```csharp
public string Name { get; private set; }   // بیرون فقط می‌خواند
public int Age { get; protected set; }     // subclass می‌تواند set کند
```

## ۵. Encapsulation در عمل — کلاس BankAccount

```csharp
public class BankAccount
{
    private decimal _balance;
    private readonly List<Transaction> _history = new();

    public string Owner { get; }
    public decimal Balance => _balance;
    public IReadOnlyList<Transaction> History => _history;

    public BankAccount(string owner) => Owner = owner;

    public void Deposit(decimal amt) { Validate(amt); _balance += amt; Log("Deposit", amt); }
    public void Withdraw(decimal amt) { Validate(amt); if (amt > _balance) throw new InvalidOperationException(); _balance -= amt; Log("Withdraw", amt); }
    private void Validate(decimal amt) { if (amt <= 0) throw new ArgumentException(); }
    private void Log(string type, decimal amt) => _history.Add(new Transaction(type, amt, _balance));
}
```

## خطاهای رایج
- public کردن فیلدهای داخلی → encapsulation نقض می‌شود
- setter بدون اعتبارسنجی → دادهٔ نامعتبر وارد می‌شود
- برگرداندن List قابل‌تغییر به بیرون → caller می‌تواند دستکاری کند → `IReadOnlyList`

## جمع‌بندی
- داده را private نگه دارید، دسترسی را کنترل کنید
- invariant را با property و متدها حفظ کنید
- جلسهٔ بعد: ارث‌بری

// جلسه ۱۸ — Encapsulation

var acc = new BankAccount("سارا");
acc.Deposit(1000);
acc.Deposit(500);
acc.Withdraw(300);
Console.WriteLine($"{acc.Owner}: {acc.Balance:C}");
foreach (var t in acc.History) Console.WriteLine($"  {t.Type}: {t.Amount:C} → {t.BalanceAfter:C}");

// تست invariant
try { acc.Withdraw(99999); } catch (InvalidOperationException) { Console.WriteLine("برداشت بیش از موجودی رد شد"); }
try { acc.Deposit(-50); } catch (ArgumentException) { Console.WriteLine("مبلغ منفی رد شد"); }
try { acc.Deposit(0); } catch (ArgumentException) { Console.WriteLine("صفر رد شد"); }

public record Transaction(string Type, decimal Amount, decimal BalanceAfter);

public class BankAccount
{
    private decimal _balance;
    private readonly List<Transaction> _history = new();
    public string Owner { get; }
    public decimal Balance => _balance;
    public IReadOnlyList<Transaction> History => _history;

    public BankAccount(string owner) => Owner = owner;

    public void Deposit(decimal amt)
    {
        Validate(amt);
        _balance += amt;
        _history.Add(new Transaction("Deposit", amt, _balance));
    }

    public void Withdraw(decimal amt)
    {
        Validate(amt);
        if (amt > _balance) throw new InvalidOperationException("موجودی ناکافی");
        _balance -= amt;
        _history.Add(new Transaction("Withdraw", amt, _balance));
    }

    private static void Validate(decimal amt)
    {
        if (amt <= 0) throw new ArgumentException("مبلغ باید مثبت باشد");
    }
}

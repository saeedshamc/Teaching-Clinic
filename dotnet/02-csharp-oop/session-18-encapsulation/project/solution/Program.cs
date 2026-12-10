// پاسخ پروژهٔ جلسه ۱۸
public record Tx(string Type, decimal Amount, decimal BalanceAfter, DateTime At);

public class Wallet
{
    private decimal _balance;
    private readonly List<Tx> _txs = new();
    public string Owner { get; }
    public decimal Balance => _balance;
    public IReadOnlyList<Tx> Transactions => _txs;

    public Wallet(string owner) => Owner = owner;

    public void Deposit(decimal amt) => Apply(amt, "Deposit");
    public void Withdraw(decimal amt)
    {
        if (amt > _balance) throw new InvalidOperationException("موجودی ناکافی");
        Apply(-amt, "Withdraw");
    }
    public static void Transfer(Wallet from, Wallet to, decimal amt)
    {
        from.Withdraw(amt); to.Deposit(amt);
    }
    private void Apply(decimal amt, string type)
    {
        if (amt == 0) throw new ArgumentException();
        _balance += amt;
        _txs.Add(new Tx(type, amt, _balance, DateTime.Now));
    }
}

var w1 = new Wallet("علی"); var w2 = new Wallet("سارا");
w1.Deposit(1000);
Wallet.Transfer(w1, w2, 400);
Console.WriteLine($"علی: {w1.Balance:C} — سارا: {w2.Balance:C}");
foreach (var t in w1.Transactions) Console.WriteLine($"  {t.Type} {t.Amount:C} → {t.BalanceAfter:C}");
try { w1.Withdraw(99999); } catch { Console.WriteLine("برداشت بیش از موجودی رد شد"); }

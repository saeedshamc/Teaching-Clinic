// جلسه ۳۴ — Exception سفارشی

// استفاده از exception سفارشی
var account = new BankAccount("سارا", 500);

try
{
    account.Withdraw(600);
}
catch (InsufficientFundsException ex)
{
    Console.WriteLine($"❌ {ex.Message}");
    Console.WriteLine($"   موجودی: {ex.Balance:C} — درخواست: {ex.Requested:C}");
}

// سلسله‌مراتب — specific قبل از general
try { throw new UserNotFoundException(42); }
catch (UserNotFoundException ex) { Console.WriteLine($"User error: {ex.Message}, Id={ex.UserId}"); }
catch (AppException ex) { Console.WriteLine($"App error: {ex.Message}"); }

// یا
try { ValidateAge(-5); }
catch (ValidationException ex) { Console.WriteLine($"Validation: {ex.Message}"); }

static void ValidateAge(int age)
{
    if (age < 0) throw new ValidationException("سن نمی‌تواند منفی باشد");
    if (age > 150) throw new ValidationException("سن نامعتبر");
}

public class AppException : Exception
{
    public AppException(string msg) : base(msg) { }
    public AppException(string msg, Exception inner) : base(msg, inner) { }
}

public class InsufficientFundsException : AppException
{
    public decimal Balance { get; }
    public decimal Requested { get; }
    public InsufficientFundsException(decimal balance, decimal requested)
        : base($"موجودی ناکافی: {balance:C} — درخواست: {requested:C}")
    { Balance = balance; Requested = requested; }
}

public class UserNotFoundException : AppException
{
    public int UserId { get; }
    public UserNotFoundException(int id) : base($"کاربر {id} یافت نشد") => UserId = id;
}

public class ValidationException : AppException
{
    public ValidationException(string msg) : base(msg) { }
}

public class BankAccount
{
    private decimal _balance;
    public string Owner { get; }
    public BankAccount(string owner, decimal balance) { Owner = owner; _balance = balance; }
    public void Withdraw(decimal amt)
    {
        if (amt > _balance) throw new InsufficientFundsException(_balance, amt);
        _balance -= amt;
    }
}

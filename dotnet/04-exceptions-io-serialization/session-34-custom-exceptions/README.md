# جلسه ۳۴ — Exception سفارشی

## اهداف یادگیری
- کلاس Exception سفارشی بسازید
- از `Exception` یا `ApplicationException` ارث ببرید
- serialization constructor را بشناسید

## پیش‌نیازها
- جلسهٔ ۳۳

## مدت زمان پیشنهادی
۳۵ دقیقه

---

## ۱. چرا Exception سفارشی؟

برای خطاهای domain-specific که معنای تجاری دارند:

```csharp
public class InsufficientFundsException : Exception
{
    public decimal Balance { get; }
    public decimal Requested { get; }

    public InsufficientFundsException(decimal balance, decimal requested)
        : base($"موجودی ناکافی: {balance:C} — درخواست: {requested:C}")
    {
        Balance = balance;
        Requested = requested;
    }
}
```

## ۲. ارث‌بری از Exception

```csharp
// مستقیم از Exception (پیشنهاد می‌شود)
public class ValidationException : Exception
{
    public ValidationException(string message) : base(message) { }
    public ValidationException(string message, Exception inner) : base(message, inner) { }
}

// یا از ApplicationException (قدیمی‌تر — کمتر استفاده می‌شود)
```

## ۳. چند Constructor استاندارد

```csharp
public class OrderException : Exception
{
    public OrderException() { }
    public OrderException(string message) : base(message) { }
    public OrderException(string message, Exception inner) : base(message, inner) { }
    // protected برای serialization (قدیمی — BinaryFormatter منسوخ)
    protected OrderException(SerializationInfo info, StreamingContext context) : base(info, context) { }
}
```

## ۴. Exception سلسله‌مراتبی

```csharp
public class AppException : Exception { }
public class ValidationException : AppException { }
public class BusinessException : AppException { }
public class NotFoundException : BusinessException { }
```

catch کردن `AppException` همهٔ خطاهای برنامه را می‌گیرد.

## ۵. Exception با داده

```csharp
public class UserNotFoundException : Exception
{
    public int UserId { get; }
    public UserNotFoundException(int userId)
        : base($"کاربر {userId} یافت نشد") => UserId = userId;
}

// catch و استفاده از داده
catch (UserNotFoundException ex)
{
    Console.WriteLine($"UserId: {ex.UserId}");   // دادهٔ اضافی
}
```

## ۶. Best Practice

- نام با `Exception` ختم شود
- پیام واضح و actionable باشد
- دادهٔ مرتبط را property کنید
- برای خطاهای domain-specific استفاده کنید، نه برای همه‌چیز
- از `Exception` عمومی برای catch نهایی استفاده کنید

## خطاهای رایج
- ارث از `ApplicationException` → قدیمی، مستقیم از `Exception` بهتر است
- Exception برای flow control → نه
- پیام exception بدون اطلاعات کافی برای debug

## جمع‌بندی
- Exception سفارشی برای خطاهای domain
- نام‌گذاری با پسوند Exception
- دادهٔ مرتبط را property کنید
- جلسهٔ بعد: File I/O

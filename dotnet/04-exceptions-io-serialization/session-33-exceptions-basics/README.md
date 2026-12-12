# جلسه ۳۳ — Exception مبانی

## اهداف یادگیری
- `try/catch/finally` را بنویسید
- Exceptionهای رایج را بشناسید
- `throw` و `throw;` را درک کنید
- exception filter و when را یاد بگیرید

## پیش‌نیازها
- فاز ۲ کامل

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. try/catch/finally

```csharp
try
{
    var result = int.Parse(Console.ReadLine()!);
    Console.WriteLine(result);
}
catch (FormatException ex)
{
    Console.WriteLine($"ورودی نامعتبر: {ex.Message}");
}
catch (Exception ex)          // عمومی — آخر می‌آید
{
    Console.WriteLine($"خطا: {ex.Message}");
}
finally
{
    Console.WriteLine("همیشه اجرا می‌شود");
}
```

## ۲. Exceptionهای رایج

| Exception | علت |
|---|---|
| `NullReferenceException` | دسترسی به null |
| `IndexOutOfRangeException` | index خارج از محدوده |
| `ArgumentException` | آرگومان نامعتبر |
| `InvalidOperationException` | عملیات نامعتبر در وضعیت فعلی |
| `FormatException` | parse ناموفق |
| `DivideByZeroException` | تقسیم بر صفر |
| `FileNotFoundException` | فایل نیست |
| `KeyNotFoundException` | key در Dictionary نیست |

## ۳. throw و rethrow

```csharp
static int Divide(int a, int b)
{
    if (b == 0) throw new DivideByZeroException("مخرج نمی‌تواند صفر باشد");
    return a / b;
}

try { Divide(10, 0); }
catch (DivideByZeroException ex) { Console.WriteLine(ex.Message); }
```

**نکته:** `throw ex;` stack trace را reset می‌کند → همیشه `throw;` استفاده کنید:

```csharp
catch (Exception)
{
    // log
    throw;   // ✅ stack trace حفظ می‌شود
}
```

## ۴. Exception Filter (when)

```csharp
try { ... }
catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
{
    // فقط 404
}
catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.TooManyRequests)
{
    // فقط 429
}
catch (HttpRequestException) { /* بقیه */ }
```

## ۵. GetBaseException و InnerException

```csharp
catch (Exception ex)
{
    Console.WriteLine(ex.Message);           // پیام فعلی
    Console.WriteLine(ex.InnerException);     // علت ریشه‌ای
    Console.WriteLine(ex.StackTrace);         // کجا اتفاق افتاد
}
```

## ۶. Exception به‌عنوان return

به‌جای return کردن null یا -1 برای خطا، exception پرتاب کنید — واضح‌تر:

```csharp
// بد
static int? FindUser(int id) => users.FirstOrDefault(u => u.Id == id)?.Id;

// خوب — یا null با nullable، یا exception اگر واقعاً خطاست
static User GetUser(int id) => users.FirstOrDefault(u => u.Id == id)
    ?? throw new KeyNotFoundException($"User {id} not found");
```

## خطاهای رایج
- `catch (Exception)` بدون rethrow → خطاها پنهان می‌شوند
- `throw ex;` به‌جای `throw;` → stack trace از دست می‌رود
- استفاده از exception برای flow control عادی → کند است
- خالی گذاشتن catch → bug پنهان

## جمع‌بندی
- try/catch/finally برای مدیریت خطا
- Exceptionهای خاص را catch کنید، نه فقط Exception
- `throw;` برای rethrow
- جلسهٔ بعد: Exception سفارشی

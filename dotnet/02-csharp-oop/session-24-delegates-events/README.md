# جلسه ۲۴ — Delegate و Event

## اهداف یادگیری
- `delegate` برای اشاره به متد بسازید
- `event` برای notification pattern بنویسید
- lambda و method group را به‌عنوان delegate بشناسید
- Observer pattern را پیاده‌سازی کنید

## پیش‌نیازها
- جلسهٔ ۲۳

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Delegate چیست؟

Delegate = نوع ارجاع به متد. «متد را به‌عنوان مقدار پاس بده».

```csharp
// تعریف delegate
delegate int MathOp(int a, int b);

static int Add(int a, int b) => a + b;
static int Mul(int a, int b) => a * b;

MathOp op = Add;          // method group → delegate
Console.WriteLine(op(3, 4));   // 7

op = Mul;
Console.WriteLine(op(3, 4));   // 12

// lambda
MathOp op2 = (a, b) => a - b;
Console.WriteLine(op2(10, 3)); // 7
```

## ۲. Delegateهای داخلی مهم

| Delegate | امضا | کاربرد |
|---|---|---|
| `Func<T, TResult>` | T → TResult | تابع با خروجی |
| `Action<T>` | T → void | عمل بدون خروجی |
| `Predicate<T>` | T → bool | شرط |
| `Comparison<T>` | (T,T) → int | مقایسه برای Sort |

```csharp
Func<int, int, int> add = (a, b) => a + b;
Action<string> print = Console.WriteLine;
Predicate<int> isEven = n => n % 2 == 0;
```

## ۳. Event — Publisher/Subscriber

```csharp
public class Button
{
    public event Action<string>? Clicked;   // رویداد

    public void Press() => Clicked?.Invoke("button");
}

var btn = new Button();
btn.Clicked += (sender) => Console.WriteLine($"کلیک شد: {sender}");
btn.Clicked += (sender) => Console.WriteLine("Handler دوم");
btn.Press();   // هر دو handler اجرا می‌شوند
```

- `+=` برای subscribe، `-=` برای unsubscribe
- `?.Invoke` چون ممکن است هیچ listener نباشد

## ۴. Event با delegate سفارشی

```csharp
public delegate void TemperatureChangedHandler(object sender, double newTemp);

public class Thermostat
{
    private double _temp;
    public event TemperatureChangedHandler? TemperatureChanged;
    public double Temperature
    {
        get => _temp;
        set { _temp = value; TemperatureChanged?.Invoke(this, value); }
    }
}
```

## ۵. مثال — سیستم لاگ

```csharp
public class Logger
{
    public event Action<string>? OnLog;
    public void Log(string msg) => OnLog?.Invoke($"[{DateTime.Now:HH:mm:ss}] {msg}");
}

var logger = new Logger();
logger.OnLog += msg => Console.WriteLine($"Console: {msg}");
logger.OnLog += msg => File.AppendAllText("log.txt", msg + "\n");
logger.Log("شروع برنامه");
```

## خطاهای رایج
- فراموش کردن `?.` روی event → NullReferenceException
- subscribe کردن چندبار → handler تکراری → `-=` قبل از `+=` یا چک
- delegate را مثل function pointer C در نظر گرفتن — GC-managed است

## جمع‌بندی
- Delegate = اشاره به متشدد
- Event = delegate + encapsulation (فقط += و -= از بیرون)
- `Func`/`Action` برای اکثر موارد کافی است
- جلسهٔ بعد: فاز ۳ — Collections و Generics

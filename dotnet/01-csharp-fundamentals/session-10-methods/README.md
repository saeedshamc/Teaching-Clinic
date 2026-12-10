# جلسه ۱۰ — متدها و پارامترها

## اهداف یادگیری
- متد تعریف و فراخوانی کنید
- پارامترها: value، ref، out، params، optional، named
- متدهای static و overload را بشناسید

## پیش‌نیازها
- جلسهٔ ۹

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. تعریف متد

```csharp
static int Add(int a, int b) => a + b;

static void Greet(string name)
{
    Console.WriteLine($"سلام {name}");
}
```

## ۲. انواع پارامتر

```csharp
// value (پیش‌فرض) — کپی
static void ChangeValue(int x) { x = 99; }

// ref — ارجاع، باید مقداردهی اولیه داشته باشد
static void ChangeRef(ref int x) { x = 99; }
int n = 1; ChangeRef(ref n);  // n = 99

// out — خروجی، نیازی به مقدار اولیه نیست
static bool TryParse(string s, out int result)
{
    return int.TryParse(s, out result);
}

// params — پارامترهای متغیر
static double Sum(params double[] numbers) => numbers.Sum();
Sum(1, 2, 3, 4, 5);

// optional و named
static void Log(string msg, string level = "INFO", bool timestamp = true) { }
Log("hi", timestamp: false);   // named argument
```

## ۳. static در برابر instance

```csharp
class Math
{
    public static int Add(int a, int b) => a + b;   // بدون نمونه
    public int Multiply(int a, int b) => a * b;     // نیازمند نمونه
}
Math.Add(1, 2);                    // static — مستقیم
var m = new Math(); m.Multiply(2, 3);
```

## ۴. Overload

Overload یعنی چند متد با نام یکسان ولی امضای متفاوت. در متدهای کلاس به‌خوبی کار می‌کند:

```csharp
class Calc
{
    public static int Add(int a, int b) => a + b;
    public static double Add(double a, double b) => a + b;
    public static string Add(string a, string b) => a + b;
}
Calc.Add(1, 2);        // int
Calc.Add(1.5, 2.5);    // double — بر اساس نوع آرگومان انتخاب می‌شود
```

نکته: در top-level statements (محلی)، overload با نام یکسان مجاز نیست؛ برای demo از کلاس استفاده کنید (همان‌طور که در `src/Program.cs` با `AddDouble` دیدید).

## ۵. Return چندگانه

```csharp
static (int sum, int product) Calc(int a, int b) => (a + b, a * b);
var (sum, product) = Calc(3, 4);   // deconstruction
```

## خطاهای رایج
- `out` بدون مقداردهی → خطای کامپایل
- `ref` بدون مقدار اولیه → خطا
- Overload با امضای یکسان → کامپایل نمی‌شود

## جمع‌بندی
- `ref` برای تغییر، `out` برای خروجی، `params` برای لیست متغیر
- static برای متدهای بدون state
- جلسهٔ بعد: آرایه‌ها

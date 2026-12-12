# جلسه ۲۹ — LINQ مبانی

## اهداف یادگیری
- `System.Linq` را import و متدهای اصلی را بشناسید
- `Where`, `Select`, `OrderBy`, `First`, `Count` را به‌کار ببرید
- deferred execution در LINQ را درک کنید

## پیش‌نیازها
- جلسهٔ ۲۸

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. LINQ چیست؟

Language Integrated Query — متدهای extension روی `IEnumerable<T>` برای کوئری روی داده.

```csharp
using System.Linq;

var nums = new[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

var evens = nums.Where(n => n % 2 == 0);           // 2,4,6,8,10
var squares = nums.Select(n => n * n);              // 1,4,9,...
var ordered = nums.OrderByDescending(n => n);        // 10..1
var first = nums.First();                            // 1
var firstEven = nums.First(n => n % 2 == 0);        // 2
var count = nums.Count(n => n > 5);                  // 5
var sum = nums.Sum();                                // 55
var avg = nums.Average();                            // 5.5
var any = nums.Any(n => n > 9);                      // true
var all = nums.All(n => n > 0);                      // true
```

## ۲. متدهای پرکاربرد

### Filtering
```csharp
.Where(x => condition)       // فیلتر
.Where((x, i) => ...)        // با index
.Distinct()                  // بدون تکرار
.Skip(n).Take(m)             // صفحه‌بندی
```

### Projection
```csharp
.Select(x => new { x.Name, x.Age })   // anonymous
.Select((x, i) => ...)                  // با index
```

### Ordering
```csharp
.OrderBy(x => x.Prop)                  // صعودی
.OrderByDescending(x => x.Prop)        // نزولی
.ThenBy(x => x.Secondary)              // دومین کلید
```

### Aggregation
```csharp
.Count(), Sum(), Average(), Min(), Max()
.Aggregate(seed, (acc, x) => ...)      // custom
```

### Element
```csharp
.First(), FirstOrDefault(), Single(), SingleOrDefault()
.Last(), LastOrDefault()
.ElementAt(n)
```

### Quantifier
```csharp
.Any(), All()
.Contains(x)
```

## ۳. Deferred Execution

```csharp
var q = nums.Where(n => n > 5);   // هنوز اجرا نشده!
Console.WriteLine("قبل از ToList");
var list = q.ToList();            // حالا اجرا شد
// یا:
foreach (var n in q) ...          // enumerate → اجرا
```

## ۴. ToList و ToArray

```csharp
var list = nums.Where(...).ToList();   // materialize
var arr = nums.Select(...).ToArray();
```

برای اجرای فوری در non-LINQ context یا چند بار enumerate.

## ۵. مثال واقعی — Student

```csharp
var students = new List<Student>
{
    new() { Name = "علی", Age = 20, Grade = 18 },
    new() { Name = "سارا", Age = 22, Grade = 19 },
    new() { Name = "رضا", Age = 19, Grade = 15 },
};

var adults = students.Where(s => s.Age >= 20);
var names = adults.Select(s => s.Name);
var topStudents = students.Where(s => s.Grade >= 17).OrderByDescending(s => s.Grade);
var avgGrade = students.Average(s => s.Grade);
var hasHonor = students.Any(s => s.Grade == 20);
```

## خطاهای رایج
- `First()` روی empty → `InvalidOperationException` → `FirstOrDefault()`
- `Single()` وقتی چند تا هست → exception → `SingleOrDefault()`
- `ToList()` را فراموش کردن وقتی نیاز به چند بار enumerate هست
- deferred execution را در نظر نگرفتن (تغییر source بعد از ساخت query)

## جمع‌بندی
- LINQ = کوئری روی IEnumerable با متدهای زنجیره‌ای
- deferred تا enumerate/ToList
- جلسهٔ بعد: LINQ پیشرفته

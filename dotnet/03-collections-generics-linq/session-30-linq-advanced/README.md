# جلسه ۳۰ — LINQ پیشرفته

## اهداف یادگیری
- `GroupBy`, `Join`, `SelectMany`, `Aggregate` را به‌کار ببرید
- `Zip`, `Chunk`, `Append`, `Prepend` را بشناسید
- Nested queries و performance را درک کنید

## پیش‌نیازها
- جلسهٔ ۲۹

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. GroupBy

```csharp
var students = new[]
{
    new { Name = "علی", Grade = "A" },
    new { Name = "سارا", Grade = "B" },
    new { Name = "رضا", Grade = "A" },
};

var groups = students.GroupBy(s => s.Grade);
foreach (var g in groups)
{
    Console.WriteLine($"Grade {g.Key}: {g.Count()} نفر — {string.Join(", ", g.Select(s => s.Name))}");
}
```

## ۲. SelectMany — flatten

```csharp
var orders = new[]
{
    new { Id = 1, Items = new[] { "A", "B" } },
    new { Id = 2, Items = new[] { "C" } },
};

var allItems = orders.SelectMany(o => o.Items);   // A,B,C
var withOrder = orders.SelectMany(o => o.Items.Select(i => $"{o.Id}:{i}"));  // 1:A,1:B,2:C
```

## ۳. Join

```csharp
var customers = new[] { new { Id = 1, Name = "علی" }, new { Id = 2, Name = "سارا" } };
var orders = new[] { new { Id = 10, CustomerId = 1, Total = 100 }, new { Id = 11, CustomerId = 2, Total = 200 } };

var joined = from c in customers
             join o in orders on c.Id equals o.CustomerId
             select new { c.Name, o.Total };
// یا method syntax:
var joined2 = customers.Join(orders, c => c.Id, o => o.CustomerId, (c, o) => new { c.Name, o.Total });
```

## ۴. Aggregate

```csharp
var nums = new[] { 1, 2, 3, 4, 5 };
int product = nums.Aggregate(1, (acc, x) => acc * x);   // 120
string concat = nums.Aggregate("", (acc, x) => acc + x); // "12345"
```

## ۵. Zip, Chunk, Append/Prepend

```csharp
var a = new[] { 1, 2, 3 };
var b = new[] { "x", "y", "z" };
var zipped = a.Zip(b, (n, s) => $"{n}-{s}");   // "1-x","2-y","3-z"

var chunks = nums.Chunk(2);                     // [1,2],[3,4],[5]
foreach (var chunk in chunks) Console.WriteLine(string.Join(",", chunk));

var withExtra = nums.Append(99).Prepend(0);     // 0,1,2,3,4,5,99
```

## ۶. Any/All با predicate

```csharp
bool hasAdult = people.Any(p => p.Age >= 18);
bool allStudents = people.All(p => p.IsStudent);
```

## ۷. Performance

```csharp
// بد — چند بار enumerate
var q = data.Where(...).Select(...);
var count = q.Count();   // اجرا ۱
var list = q.ToList();   // اجرا ۲ — دوباره!

// خوب — ToList یک بار
var list = data.Where(...).Select(...).ToList();
var count = list.Count;
```

## خطاهای رایج
- Join روی لیست بزرگ بدون index → O(n*m) → Dictionary برای lookup
- `SelectMany` را با `Select` اشتباه می‌گیرید — SelectMany flatten می‌کند
- Aggregate بدون seed → اولین عنصر seed می‌شود

## جمع‌بندی
- GroupBy برای دسته‌بندی، Join برای ترکیب، SelectMany برای flatten
- Aggregate برای custom aggregation
- جلسهٔ بعد: Query Syntax

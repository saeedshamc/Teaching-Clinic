# جلسه ۳۱ — LINQ Query Syntax

## اهداف یادگیری
- `from ... where ... select` را بنویسید
- `join`, `group by`, `orderby`, `let` را بشناسید
- Method syntax در برابر Query syntax را مقایسه کنید

## پیش‌نیازها
- جلسهٔ ۳۰

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Query Syntax

```csharp
var nums = new[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

var evens = from n in nums
            where n % 2 == 0
            select n;
// معادل: nums.Where(n => n % 2 == 0)
```

## ۲. الگوی کامل

```csharp
from n in nums              // from — منبع
where n > 5                 // where — فیلتر (چند بار مجاز)
orderby n descending        // orderby — مرتب‌سازی
select n * n;               // select — projection
```

## ۳. join

```csharp
var result = from c in customers
             join o in orders on c.Id equals o.CustomerId
             where o.Total > 100
             select new { c.Name, o.Total };
```

## ۴. group by

```csharp
var groups = from s in students
             group s by s.Grade into g
             select new { Grade = g.Key, Count = g.Count(), Names = g.Select(x => x.Name) };
```

## ۵. let — متغیر میانی

```csharp
var query = from n in nums
            let square = n * n
            where square > 25
            select new { n, square };
```

## ۶. into — ادامهٔ query

```csharp
var query = from n in nums
            where n % 2 == 0
            into evens
            where evens > 5
            select evens;
```

## ۷. Query در برابر Method

| Query Syntax | Method Syntax |
|---|---|
| خوانا برای join/group | فشرده‌تر |
| شبیه SQL | انعطاف بیشتر |
| محدود به الگوهای خاص | همهٔ متدها |
| برای کاربران SQL آشنا‌تر | برای توسعه‌دهندگان C# |

**قاعده:** برای join/group پیچیده query syntax خواناتر است؛ برای بقیه method syntax.

## خطاهای رایج
- فراموش کردن `into` بعد از group by
- `let` را با `select` اشتباه می‌گیرید — let متغیر میانی است
- join بدون `equals` → کامپایل نمی‌شود

## جمع‌بندی
- Query syntax برای الگوهای SQL-like
- Method syntax برای زنجیره‌های پیچیده‌تر
- جلسهٔ بعد: Comparer و Sorting

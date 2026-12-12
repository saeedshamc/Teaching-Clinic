# جلسه ۳۲ — Comparer و Sorting

## اهداف یادگیری
- `IComparable` و `IComparer` را پیاده‌سازی کنید
- `Comparison<T>` delegate برای sort سفارشی بنویسید
- `OrderBy` با multiple keys را به‌کار ببرید

## پیش‌نیازها
- جلسهٔ ۳۱

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. IComparable — مقایسهٔ ذاتی

```csharp
public class Person : IComparable<Person>
{
    public string Name { get; set; } = "";
    public int Age { get; set; }

    public int CompareTo(Person? other)
    {
        if (other == null) return 1;
        return Age.CompareTo(other.Age);   // بر اساس سن
    }
}

var people = new List<Person> { ... };
people.Sort();   // از IComparable استفاده می‌کند
```

`CompareTo` برمی‌گرداند: منفی (this < other)، صفر (برابر)، مثبت (this > other).

## ۲. IComparer — مقایسهٔ خارجی

```csharp
public class PersonByNameComparer : IComparer<Person>
{
    public int Compare(Person? x, Person? y)
        => string.Compare(x?.Name, y?.Name, StringComparison.OrdinalIgnoreCase);
}

people.Sort(new PersonByNameComparer());
// یا: people.Sort(PersonByNameComparer.Instance);  // singleton برای perf
```

## ۳. Comparison<T> — lambda برای sort

```csharp
people.Sort((a, b) => a.Age.CompareTo(b.Age));          // بر اساس سن
people.Sort((a, b) => string.Compare(a.Name, b.Name));  // بر اساس نام
```

## ۴. LINQ OrderBy با چند کلید

```csharp
var sorted = people
    .OrderBy(p => p.Age)           // اول سن
    .ThenBy(p => p.Name)            // بعد نام
    .ToList();
```

## ۵. SortedList و SortedSet با Comparer

```csharp
var sortedDict = new SortedList<string, int>(StringComparer.OrdinalIgnoreCase);
sortedDict["Banana"] = 2;
sortedDict["apple"] = 1;
// keys → apple, Banana (case-insensitive)

var sortedSet = new SortedSet<int>(Comparer<int>.Create((a, b) => b.CompareTo(a)));  // نزولی
```

## ۶. Custom IComparer برای complex

```csharp
public class ProductComparer : IComparer<Product>
{
    public int Compare(Product? x, Product? y)
    {
        if (x == null || y == null) return 0;
        // اول دسته، بعد قیمت
        int cat = string.Compare(x.Category, y.Category);
        return cat != 0 ? cat : x.Price.CompareTo(y.Price);
    }
}

products.Sort(new ProductComparer());
// Electronics/Mouse, Electronics/Laptop, Food/Bread...
```

## خطاهای رایج
- `CompareTo` که inconsistent است (a<b و b<a هر دو true) → sort خراب می‌شود
- فراموش کردن null check در CompareTo/Compare
- `OrderBy` را با `Sort` اشتباه می‌گیرید — OrderBy LINQ (ایمن)، Sort لیست را inplace تغییر می‌دهد

## جمع‌بندی
- `IComparable` برای ترتیب ذاتی، `IComparer` برای ترتیب‌های مختلف
- `Comparison<T>` lambda برای sort سریع
- `OrderBy().ThenBy()` برای چند کلید در LINQ
- جلسهٔ بعد: فاز ۳ — Exception و I/O

# جلسه ۲۷ — Generics

## اهداف یادگیری
- `<T>` برای کد type-agnostic بنویسید
- Generic class، method و constraint را بشناسید
- `where T : ...` constraintها را به‌کار ببرید

## پیش‌نیازها
- جلسهٔ ۲۶

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. چرا Generic؟

بدون generic باید برای هر نوع کد تکراری بنویسید یا `object` استفاده کنید (boxing + cast). Generic هر دو مشکل را حل می‌کند.

## ۲. Generic Class

```csharp
public class Box<T>
{
    private T _value;
    public Box(T value) => _value = value;
    public T Value { get => _value; set => _value = value; }
    public T Get() => _value;
}

var intBox = new Box<int>(42);
var strBox = new Box<string>("سلام");
Console.WriteLine(intBox.Value + " / " + strBox.Value);
```

## ۳. Generic Method

```csharp
static T Max<T>(T a, T b) where T : IComparable<T>
    => a.CompareTo(b) > 0 ? a : b;

Max(3, 7);            // 7
Max("apple", "banana");  // "banana"
```

## ۴. Generic Constraintها

```csharp
// T باید class باشد (reference type)
static T Echo<T>(T val) where T : class => val;

// T باید struct باشد
static T? NullIfDefault<T>(T val) where T : struct => val.Equals(default) ? null : val;

// T باید new() داشته باشد
static T Create<T>() where T : new() => new T();

// T باید از Base ارث ببرد
static void Log<T>(T obj) where T : Animal => Console.WriteLine(obj.Name);

// T باید interface را پیاده کند
static T Find<T>(IEnumerable<T> items, Predicate<T> pred) where T : class;
```

## ۵. Constraintهای ترکیبی

```csharp
static T Parse<T>(string s) where T : struct, IParsable<T>
    => T.Parse(s, null);
```

## ۶. Generic Interface و Collection

```csharp
public interface IRepository<T> where T : class
{
    void Add(T entity);
    T? Get(int id);
    IEnumerable<T> All();
}

public class MemoryRepository<T> : IRepository<T> where T : class
{
    private readonly Dictionary<int, T> _items = new();
    private int _nextId = 1;
    public void Add(T entity) { /* ... */ }
    public T? Get(int id) => _items.TryGetValue(id, out var e) ? e : null;
    public IEnumerable<T> All() => _items.Values;
}
```

## ۷. `default` و `default!`

```csharp
T? result = default;    // null برای class، 0 برای int، etc.
T result2 = default!;   // suppress nullability warning
```

## خطاهای رایج
- استفاده از operator روی T بدون constraint → کامپایل نمی‌شود
- `where T : class` را فراموش کردن وقتی `T?` می‌خواهید
- Generic بیش از حد → خوانایی کم → فقط وقتی واقعاً لازم است

## جمع‌بندی
- Generic = قالب type-agnostic با type-safety
- Constraint برای محدود کردن T
- `List<T>`, `Dictionary<K,V>` مثال‌های واقعی
- جلسهٔ بعد: IEnumerable و Iterator

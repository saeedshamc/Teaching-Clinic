# جلسه ۲۶ — Dictionary، Queue و Stack

## اهداف یادگیری
- `Dictionary<K,V>` برای key-value استفاده کنید
- `Queue<T>` برای FIFO و `Stack<T>` برای LIFO
- `SortedDictionary` و `ConcurrentDictionary` را بشناسید

## پیش‌نیازها
- جلسهٔ ۲۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Dictionary<K,V>

```csharp
var dict = new Dictionary<string, int>();
dict["علی"] = 30;
dict["سارا"] = 25;
dict.Add("رضا", 28);

Console.WriteLine(dict["علی"]);            // 30 — indexer
dict.TryGetValue("مریم", out int age);     // امن — false اگر نبود
Console.WriteLine(dict.ContainsKey("علی")); // true
dict.Remove("رضا");

foreach (var kv in dict) Console.WriteLine($"{kv.Key}: {kv.Value}");
dict.Keys; dict.Values;
```

## ۲. SortedDictionary و SortedList

```csharp
var sorted = new SortedDictionary<string, int>();   // بر اساس key مرتب
sorted["banana"] = 2; sorted["apple"] = 1;
// iteration → apple, banana (مرتب)

var sortedList = new SortedList<string, int>();     // مشابه ولی آرایه‌ای داخلی
```

## ۳. Queue<T> — FIFO

```csharp
var q = new Queue<string>();
q.Enqueue("مشتری ۱");
q.Enqueue("مشتری ۲");
Console.WriteLine(q.Dequeue());    // "مشتری ۱" — اول وارد، اول خارج
q.Peek();                          // نگاه بدون حذف
q.Count;
```

## ۴. Stack<T> — LIFO

```csharp
var s = new Stack<int>();
s.Push(1); s.Push(2); s.Push(3);
Console.WriteLine(s.Pop());        // 3 — آخر وارد، اول خارج
s.Peek();                          // 2
```

## ۵. ConcurrentDictionary (پیش‌نمایش Threading)

برای دسترسی هم‌زمان از چند thread — در فاز ۵ عمیق می‌شود:

```csharp
var concurrent = new ConcurrentDictionary<string, int>();
concurrent.GetOrAdd("key", 42);    // thread-safe
```

## ۶. Immutable Collections (اختیاری)

```csharp
ImmutableDictionary<string, int> idict = ImmutableDictionary.Create<string,int>()
    .Add("a", 1).Add("b", 2);       // هر Add کپی جدید می‌سازد
```

## خطاهای رایج
- `dict[key]` روی key ناموجود → `KeyNotFoundException` → `TryGetValue` استفاده کنید
- `foreach` روی Dictionary و Remove داخل → invalid operation → `ToList()` اول
- Queue/Stack را به‌جای List برای FIFO/LIFO استفاده نکنید — O(n) می‌شود

## جمع‌بندی
- Dictionary برای lookup سریع بر اساس key
- Queue برای FIFO، Stack برای LIFO
- Sorted برای ترتیب خودکار
- جلسهٔ بعد: Generics

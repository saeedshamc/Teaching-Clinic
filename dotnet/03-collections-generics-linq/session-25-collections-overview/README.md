# جلسه ۲۵ — نمای کلی کالکشن‌ها

## اهداف یادگیری
- `System.Collections.Generic` را بشناسید
- `List<T>` و `Collection<T>` را به‌کار ببرید
- `ICollection<T>` و `IList<T>` interfaceها را درک کنید
- کالکشن‌های قدیمی (ArrayList) را بشناسید

## پیش‌نیازها
- جلسهٔ ۲۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. چرا Generic Collections؟

```csharp
// قدیمی — غیر type-safe
ArrayList list = new ArrayList();
list.Add("سلام");
list.Add(42);
list.Add(new object());   // هر چیزی!
int x = (int)list[0];      // ممکن است InvalidCastException

// مدرن — type-safe
List<string> names = new();
names.Add("سارا");
// names.Add(42);           // ❌ کامپایل نمی‌شود
```

## ۲. List<T> — مهم‌ترین کالکشن

```csharp
var list = new List<int> { 3, 1, 4, 1, 5 };

list.Add(9);                    // افزودن
list.Insert(0, 7);              // درج در موقعیت
list.Remove(1);                 // حذف اولین ۱
list.RemoveAt(0);               // حذف با index
list.Contains(4);               // true
list.IndexOf(5);                // 3
list.Sort();                    // مرتب‌سازی
list.Reverse();                 // معکوس
list.Count;                     // تعداد
list.Capacity;                  // ظرفیت (داخلی)

list.ForEach(x => Console.WriteLine(x));
foreach (var x in list) ...
```

## ۳. Collection Types

| نوع | ساختار | دسترسی | کاربرد |
|---|---|---|---|
| `List<T>` | آرایهٔ پویا | index O(1) | لیست عمومی |
| `LinkedList<T>` | گره‌های پیوندی | O(n) | درج/حذف مکرر در وسط |
| `HashSet<T>` | hash table | O(1) | مجموعهٔ بدون تکرار |
| `SortedSet<T>` | درخت | O(log n) | مجموعهٔ مرتب |
| `Queue<T>` | FIFO | O(1) | صف |
| `Stack<T>` | LIFO | O(1) | پشته |
| `Dictionary<K,V>` | hash table | O(1) | key-value |

## ۴. Interfaceهای کالکشن

```
IEnumerable<T>  → فقط foreach
ICollection<T>  → + Add/Remove/Count
IList<T>        → + indexer, Insert
ISet<T>         → مجموعه
IDictionary<K,V> → key-value
```

برای پارامترهای متد، **interface** را بپذیرید نه concrete — انعطاف بیشتر:

```csharp
// خوب
void Process(IReadOnlyList<int> data) { ... }
// بد
void Process(List<int> data) { ... }   // فقط List — نه HashSet یا array
```

## ۵. Legacy Collections (منسوخ)

```csharp
// بد — non-generic
ArrayList, Hashtable, Queue, Stack, SortedList
// جایگزین مدرن:
List<T>, Dictionary<K,V>, Queue<T>, Stack<T>, SortedList<K,V>
```

`System.Collections.Generic` از .NET 2.0 — همیشه استفاده کنید.

## خطاهای رایج
- `List<T>` را در حلقهٔ بزرگ modify کردن → `InvalidOperationException` (نسخه تغییر کرد)
- `foreach` روی List و Remove داخل حلقه → از `for` یا `RemoveAll`
- استفاده از `ArrayList` → Boxing overhead و عدم type-safety

## جمع‌بندی
- `List<T>` پیش‌فرض برای لیست
- برای نیازهای خاص: HashSet (بدون تکرار)، Queue (FIFO)، Stack (LIFO)
- همیشه generic — هرگز ArrayList
- جلسهٔ بعد: Dictionary/Queue/Stack عمیق

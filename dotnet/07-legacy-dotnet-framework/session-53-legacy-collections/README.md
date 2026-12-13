# جلسه ۵۳ — کالکشن‌های Legacy و جایگزین مدرن

## اهداف یادگیری
- `System.Collections` (non-generic) را بشناسید
- `ArrayList`, `Hashtable`, `SortedList`, `Queue`, `Stack` قدیمی
- تفاوت با `System.Collections.Generic`
- چرا generic بهتر است

## پیش‌نیازها
- جلسهٔ ۵۲، جلسهٔ ۲۵ (کالکشن‌های مدرن)

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. System.Collections — Non-generic

```csharp
using System.Collections;

// همه چیز object است — boxing/unboxing
ArrayList list = new ArrayList();
list.Add(42);           // int → object (boxing)
list.Add("hello");      // string → object
list.Add(new Person()); // Person → object

int num = (int)list[0]; // unboxing — runtime check
```

## ۲. ArrayList در برابر List<T>

```csharp
// Legacy — ArrayList
ArrayList legacy = new ArrayList();
legacy.Add(1);
legacy.Add("two");
legacy.Add(3.0);

// Modern — List<T>
List<int> modern = new List<int>();
modern.Add(1);
modern.Add(2);
modern.Add(3);
// modern.Add("four"); // ❌ compile error
```

## ۳. Hashtable در برابر Dictionary<K,V>

```csharp
// Legacy — Hashtable
Hashtable legacy = new Hashtable();
legacy["name"] = "Ali";
legacy["age"] = 30;
legacy[42] = "answer";   // هر key type

string name = (string)legacy["name"];  // cast needed

// Modern — Dictionary<K,V>
Dictionary<string, object> modern = new()
{
    ["name"] = "Ali",
    ["age"] = 30
};

// یا typed:
Dictionary<string, int> ages = new() { ["Ali"] = 30 };
int age = ages["Ali"];   // no cast
```

## ۴. SortedList و SortedList<K,V>

```csharp
// Legacy — SortedList (key-based sort)
SortedList legacy = new SortedList();
legacy["b"] = 2;
legacy["a"] = 1;
// keys sorted automatically: "a", "b"

// Modern — SortedList<K,V>
SortedList<string, int> modern = new();
modern["b"] = 2;
modern["a"] = 1;
// sorted by key
```

## ۵. Queue و Stack — Legacy

```csharp
// Legacy — System.Collections.Queue (non-generic)
Queue legacyQ = new Queue();
legacyQ.Enqueue("first");
legacyQ.Enqueue(42);
object item = legacyQ.Dequeue();

// Modern — Queue<T>
Queue<string> modernQ = new Queue<string>();
modernQ.Enqueue("first");
string item2 = modernQ.Dequeue();   // no cast
```

## ۶. BitArray

```csharp
// فقط در System.Collections — بدون generic معادل
BitArray bits = new BitArray(8);
bits[0] = true;
bits[3] = true;
Console.WriteLine(bits.Count);   // 8
```

## ۷. Performance Comparison

| Operation | ArrayList | List<T> |
|---|---|---|
| Add | boxing + slower | direct, faster |
| Access | cast needed | typed access |
| Memory | larger (object[]) | smaller (T[]) |

## ۸. Migration Guide

| Legacy | Modern |
|---|---|
| `ArrayList` | `List<T>` |
| `Hashtable` | `Dictionary<K,V>` |
| `SortedList` | `SortedList<K,V>` یا `SortedDictionary<K,V>` |
| `Queue` | `Queue<T>` |
| `Stack` | `Stack<T>` |
| `BitArray` | `BitArray` (همان — generic ندارد) |

## خطاهای رایج
- فراموش کردن cast در ArrayList → `InvalidCastException`
- boxing/unboxing overhead در loop
- استفاده از non-generic در پروژهٔ جدید

## جمع‌بندی
- System.Collections = non-generic, boxing, unsafe casts
- System.Collections.Generic = type-safe, faster, preferred
- برای پروژه‌های جدید همیشه generic استفاده کنید
- جلسهٔ بعد: Serialization قدیمی (BinaryFormatter)

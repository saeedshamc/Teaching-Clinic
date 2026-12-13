# جلسه ۵۱ — Span و Memory

## اهداف یادگیری
- `Span<T>` برای stack-allocated memory
- `Memory<T>` برای heap-allocated async-safe
- `stackalloc` و `Span` slicing
- performance benefits را درک کنید

## پیش‌نیازها
- جلسهٔ ۵۰

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. چرا Span؟

```csharp
// array — heap allocation
int[] nums = new int[1000];   // heap

// Span — stack allocation، بدون GC pressure
Span<int> span = stackalloc int[1000];   // stack!

// برای sizeهای کوچک — سریع‌تر
Span<int> small = stackalloc int[10];
small[0] = 42;
```

## ۲. Span<T> — ref struct

```csharp
Span<int> span = stackalloc int[5];
span[0] = 10;
span[1] = 20;

// slicing — بدون copy
Span<int> slice = span[1..3];   // elements 1,2
Console.WriteLine($"slice[0]={slice[0]}");   // 20

// Length
Console.WriteLine($"Length: {span.Length}");   // 5
```

## ۳. Span از array

```csharp
int[] arr = { 1, 2, 3, 4, 5 };
Span<int> span = arr;           // implicit conversion
Span<int> span2 = arr.AsSpan(); // explicit

span[0] = 99;
Console.WriteLine(arr[0]);      // 99 — same memory!
```

## ۴. Memory<T> — heap, async-safe

```csharp
// Span be used in async — Memory can
Memory<int> memory = new int[10];
memory.Span[0] = 42;            // access via .Span

// برای async methods
async Task ProcessAsync()
{
    Memory<byte> buffer = new byte[1024];
    // await ... — buffer stays valid
}
```

## ۵. stackalloc با Span

```csharp
// fixed-size buffer روی stack
Span<byte> buffer = stackalloc byte[256];
for (int i = 0; i < buffer.Length; i++)
    buffer[i] = (byte)i;

// برای string → bytes
ReadOnlySpan<char> chars = "hello";
Span<byte> bytes = stackalloc byte[chars.Length];
// encode...
```

## ６. Span برای parsing

```csharp
static bool TryParseInt(ReadOnlySpan<char> s, out int result)
{
    result = 0;
    if (s.IsEmpty) return false;
    foreach (char c in s)
    {
        if (c < '0' || c > '9') return false;
        result = result * 10 + (c - '0');
    }
    return true;
}

ReadOnlySpan<char> input = "12345";
if (TryParseInt(input, out int num))
    Console.WriteLine($"Parsed: {num}");
```

## ۷. Performance

```csharp
// بدون Span — allocation
string[] parts = text.Split(',');

// با Span — zero allocation برای parsing
ReadOnlySpan<char> span = text;
int commaIndex = span.IndexOf(',');
ReadOnlySpan<char> first = span[..commaIndex];
```

## ۸. Limitations

- `Span<T>` ref struct — cannot be boxed, cannot be in async/iterator
- `Memory<T>` برای async — safe
- `stackalloc` فقط برای sizeهای کوچک (KB not MB)

## خطاهای رایج
- Span در async method → کامپایل نمی‌شود → Memory استفاده کنید
- stackalloc بزرگ → stack overflow
- فراموش کردن که Span reference است — تغییر در span تغییر در original

## جمع‌بندی
- Span برای stack-allocated zero-copy
- Memory برای heap-allocated async-safe
- stackalloc برای bufferهای کوچک
- جلسهٔ بعد: فاز ۴ بخش ۲ — Legacy .NET Framework

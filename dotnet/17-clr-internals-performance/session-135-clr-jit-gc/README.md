# جلسه ۱۳۵ — CLR، JIT و GC

## اهداف یادگیری
- CLR (Common Language Runtime) چیست
- JIT compilation
- Garbage Collection generations
- Memory management
- Value vs Reference types در memory
- GC behavior و tuning

## پیش‌نیازها
- جلسات fundamentals

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. CLR چیست؟

Common Language Runtime = runtime environment برای .NET:

- **IL (Intermediate Language)**: Code compiled to IL, not machine code
- **JIT Compiler**: Converts IL to machine code at runtime
- **GC**: Automatic memory management
- **Type Safety**: Runtime type checking
- **Exception Handling**: Structured exception handling

## ۲. Compilation Pipeline

```
C# Code → Compiler → IL (DLL/EXE) → CLR → JIT → Machine Code → CPU
```

## ۳. JIT Compilation

JIT compiles IL to machine code **at runtime**:

- **Tiered Compilation**: Quick JIT first, optimize hot paths later
- **ReadyToRun**: Pre-compile at publish time
- **No JIT**: Interpret IL directly (rare)

```bash
# Check JIT info
dotnet --info
```

## ۴. Garbage Collection

GC automatically reclaims unused memory:

### Generations

| Generation | Objects | Frequency |
|---|---|---|
| **Gen 0** | New, short-lived | Most frequent |
| **Gen 1** | Survived Gen 0 | Less frequent |
| **Gen 2** | Long-lived | Least frequent |
| **LOH** | Large objects (>85KB) | Separate |

### GC Algorithm

```
1. Mark — find reachable objects
2. Sweep — reclaim unreachable objects
3. Compact — defragment heap (Gen 2 only)
```

## ۵. GC in Action

```csharp
// Check GC stats
var gen0 = GC.CollectionCount(0);
var gen1 = GC.CollectionCount(1);
var gen2 = GC.CollectionCount(2);
var memory = GC.GetTotalMemory(false);

// Force GC
GC.Collect();
GC.WaitForPendingFinalizers();
GC.Collect();

// Get GC mode
var gcMode = GCSettings.LatencyMode;
```

## ۶. Value vs Reference Types

```csharp
// Value types — stored on stack (usually)
int a = 5, b = a;
b = 10;
// a=5, b=10 — independent copies

// Reference types — stored on heap, stack has pointer
var list1 = new List<int> { 1, 2, 3 };
var list2 = list1;
list2.Add(4);
// list1=[1,2,3,4], list2=[1,2,3,4] — shared reference
```

## ۷. Memory Allocation

```csharp
// Small objects → Gen 0
var small = new byte[1024];

// Large objects (>85KB) → LOH
var large = new byte[100 * 1024];

// Check memory
var before = GC.GetTotalMemory(false);
// allocate...
var after = GC.GetTotalMemory(false);
Console.WriteLine($"Allocated: {(after - before) / 1024} KB");
```

## ۸. GC Tuning

```csharp
// Server GC (default for ASP.NET)
<ServerGarbageCollection>true</ServerGarbageCollection>

// Workstation GC (default for console)
<ServerGarbageCollection>false</ServerGarbageCollection>

// Concurrent GC
<ConcurrentGarbageCollection>true</ConcurrentGarbageCollection>

// GC latency mode
GCSettings.LatencyMode = GCLatencyMode.SustainedLowLatency;
```

## ۹. Best Practices

- Avoid unnecessary allocations
- Use `using` for IDisposable
- Prefer structs for small data
- Pool objects with `ArrayPool<T>`
- Monitor GC with dotnet-counters
- Consider `Span<T>` for performance

## 10. پروژهٔ این جلسه

- CLR/GC info demo
- Memory allocation test
- Value vs Reference types
- JIT performance demo

## جمع‌بندی
- CLR = runtime for .NET
- JIT = IL → machine code at runtime
- GC = automatic memory management
- Generations = Gen 0/1/2/LOH
- Value types on stack, reference on heap
- جلسهٔ بعد: Memory Management

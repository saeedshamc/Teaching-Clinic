# جلسه ۱۳۸ — BenchmarkDotNet

## اهداف یادگیری
- BenchmarkDotNet چیست
- Writing benchmarks
- [Benchmark] attribute
- [GlobalSetup] for initialization
- Reading benchmark results
- Performance comparison
- Best practices for benchmarking

## پیش‌نیازها
- جلسهٔ ۱۳۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. BenchmarkDotNet چیست؟

Library برای precise .NET performance measurement:

- Statistical analysis
- Warmup iterations
- Multiple runs for accuracy
- Memory allocation tracking
- HTML/JSON reports

## ۲. Setup

```bash
dotnet add package BenchmarkDotNet
```

## ۳. Basic Benchmark

```csharp
using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Running;

public class StringBenchmarks
{
    [Benchmark]
    public int StringConcat()
    {
        var result = "";
        for (int i = 0; i < 100; i++)
            result += i.ToString();
        return result.Length;
    }

    [Benchmark]
    public int StringBuilder()
    {
        var sb = new StringBuilder();
        for (int i = 0; i < 100; i++)
            sb.Append(i);
        return sb.Length;
    }
}

// Run
var summary = BenchmarkRunner.Run<StringBenchmarks>();
```

## ۴. GlobalSetup

```csharp
public class MyBenchmarks
{
    private string _text = "";

    [GlobalSetup]
    public void Setup()
    {
        _text = string.Join(" ", Enumerable.Range(0, 100).Select(i => $"word{i}"));
    }

    [Benchmark]
    public int ProcessText()
    {
        return _text.Split(' ').Length;
    }
}
```

## 5. Benchmark Parameters

```csharp
public class SortingBenchmarks
{
    [Params(100, 1000, 10000)]
    public int Size;

    private int[] _data = Array.Empty<int>();

    [GlobalSetup]
    public void Setup()
    {
        _data = Enumerable.Range(0, Size).OrderBy(_ => Random.Shared.Next()).ToArray();
    }

    [Benchmark]
    public void Sort()
    {
        Array.Sort(_data);
    }
}
```

## 6. Reading Results

```
BenchmarkDotNet=v0.14.0, OS=Windows
Intel Core i7-9700K CPU 3.60GHz
```

| Method | Mean | Error | StdDev | Allocated |
|---|---|---|---|---|
| StringConcat | 1,234 ns | ±56 ns | ±42 ns | 1.2 KB |
| StringBuilder | 567 ns | ±23 ns | ±18 ns | 856 B |
| StringJoin | 234 ns | ±12 ns | ±9 ns | 432 B |

**Mean** = average time
**Error** = margin of error
**StdDev** = standard deviation
**Allocated** = memory allocated

## 7. Benchmark Best Practices

```csharp
// DON'T benchmark in Release mode only
// BenchmarkDotNet handles this automatically

// DO use [GlobalSetup] for expensive initialization
[GlobalSetup]
public void Setup() { /* expensive setup */ }

// DO use [IterationSetup] for per-iteration setup
[IterationSetup]
public void IterationSetup() { /* reset state */ }

// DO return values to prevent optimization
[Benchmark]
public int MyMethod()
{
    return ComputeSomething(); // return value prevents dead code elimination
}

// DON'T benchmark I/O or network
// DO benchmark CPU-bound operations
```

## 8. Advanced Features

```csharp
// Memory diagnosis
[Benchmark]
[MemoryDiagnoser]
public void AllocateMemory() { ... }

// Custom job configuration
[Benchmark]
[SimpleJob(RuntimeMoniker.Net80)]
public void Method() { ... }

// Params for multiple values
[Params(10, 100, 1000)]
public int N;
```

## 9. Real-World Example

```csharp
public class JsonBenchmarks
{
    private string _json = "";
    private List<Patient> _patients = new();

    [GlobalSetup]
    public void Setup()
    {
        _patients = Enumerable.Range(1, 1000)
            .Select(i => new Patient { Id = i, Name = $"Patient{i}" })
            .ToList();
        _json = JsonSerializer.Serialize(_patients);
    }

    [Benchmark]
    public string Serialize() => JsonSerializer.Serialize(_patients);

    [Benchmark]
    public List<Patient>? Deserialize() =>
        JsonSerializer.Deserialize<List<Patient>>(_json);
}
```

## 10. پروژهٔ این جلسه

- StringBenchmarks with multiple approaches
- GlobalSetup for initialization
- Params for different sizes
- MemoryDiagnoser for allocations
- Result analysis

## جمع‌بندی
- BenchmarkDotNet = precise .NET benchmarking
- [Benchmark] = method to measure
- [GlobalSetup] = one-time setup
- [Params] = multiple test cases
- Run with `dotnet run -c Release`
- Analyze Mean, Error, Allocated
- جلسهٔ بعد: Phase 9 Complete → Phase 10

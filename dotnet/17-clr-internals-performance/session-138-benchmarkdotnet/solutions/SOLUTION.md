# پاسخ تمرین‌های جلسه ۱۳۸

1. Precise .NET performance measurement library
2. Marks method for benchmarking — measures execution time and memory
3. One-time setup before benchmarks — avoids setup overhead
4. `[Benchmark]` methods comparing String.Concat vs StringBuilder vs Join
5. `[Params(100, 1000, 10000)] public int Size` — runs benchmark for each
6. `[MemoryDiagnoser]` + `JsonSerializer.Serialize/Deserialize` benchmarks

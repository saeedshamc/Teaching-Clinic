# جلسه ۱۴۸ — Android Profiler

## اهداف یادگیری

- Android Profiler برای CPU، Memory، Energy.
- System Trace برای frame rendering.
- Layout Inspector برای recomposition count.
- شناسایی bottleneck قبل از بهینه‌سازی.

## پیش‌نیازها

- آشنایی با Android Studio.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Profile؟

بهینه‌سازی بدون اندازه‌گیری حدس است. Profiling دادهٔ واقعی می‌دهد.

---

## بخش ۲ — Android Profiler

Android Studio → **View → Tool Windows → Profiler** → دستگاه/emulator انتخاب کنید.

| Trace | اندازه‌گیری |
|---|---|
| CPU | thread activity، method calls |
| Memory | allocations، heap dumps |
| Energy | battery consumption |
| Network | HTTP requests |

---

## بخش ۳ — CPU Profiling

- Sampling: overhead کم، برای long-running.
- Instrumentation: دقیق، برای microbenchmark.

برای `LazyColumn` scroll، CPU trace method callهای recomposition را نشان می‌دهد.

---

## بخش ۴ — Memory Profiling

- Allocation tracking: چه چیزی allocate می‌شود.
- Heap dump: object graph.

در Compose، recomposition می‌تواند allocation ایجاد کند — memory trace آن را نشان می‌دهد.

---

## بخش ۵ — System Trace

برای frame drops:

- Choreographer frame timeline.
- Input → animation → draw pipeline.

اگر frame > 16ms → jank.

---

## بخش ۶ — Layout Inspector

- Show recomposition counts.
- Highlight recomposing composableها.

سریع‌ترین راه برای دیدن recomposition اضافی.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| بهینه‌سازی بدون profile | اول measure، بعد optimize |
| فقط release build | debug هم مفید است ولی متفاوت |
| frame drop نادیده گرفتن | System Trace بررسی کنید |
| recomposition بدون دلیل | Layout Inspector چک کنید |
| allocation در composition | `remember` یا `derivedStateOf` |

---

## جمع‌بندی

در این جلسه Android Profiler و Layout Inspector را یاد گرفتید.

**جلسهٔ بعد:** `22-performance-and-optimization/session-149-macrobenchmark-baseline/` — Macrobenchmark و Baseline Profile

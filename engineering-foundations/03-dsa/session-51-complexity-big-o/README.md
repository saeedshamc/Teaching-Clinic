# جلسهٔ ۵۱ — Complexity Analysis: Big-O، Amortized

## اهداف یادگیری
- Big-O، Big-Ω، Big-Θ و 의미 آن‌ها
- time complexity vs space complexity
- best/average/worst case
- amortized analysis (چرا `list.append` در Python O(1) است)
- empirical measurement در برابر theoretical analysis

## پیش‌نیازها
- هیچ — اولین جلسهٔ DSA

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Big-O چیست؟

Big-Oupper bound رشد زمان/فضا نسبت به input size `n`:

```
O(1)     ثابت        → array index
O(log n) logarithmic  → binary search
O(n)     linear       → loop ساده
O(n log n)            → merge sort
O(n²)    quadratic    → nested loops
O(2ⁿ)    exponential  → naive fibonacci
```

قانون: برای n بزرگ، جملهٔ غالب مهم است — `O(n² + n)` = `O(n²)`.

## مبحث ۲ — جدول مرجع

| Complexity | n=10 | n=100 | n=1000 | n=10000 |
|---|---|---|---|---|
| O(1) | 1 | 1 | 1 | 1 |
| O(log n) | ~3 | ~7 | ~10 | ~13 |
| O(n) | 10 | 100 | 1k | 10k |
| O(n log n) | ~33 | ~664 | ~10k | ~132k |
| O(n²) | 100 | 10k | 1M | 100M |
| O(2ⁿ) | 1k | huge | — | — |

## مبحث ۳ — best/average/worst

```python
def find(arr, x):           # average O(n/2)، worst O(n)
    for i, v in enumerate(arr):
        if v == x: return i
    return -1

def binary_search(arr, x):  # همیشه O(log n) — best=avg=worst
    ...
```

در مصاحبه‌ها **worst case** را می‌گویند مگر خلافش ذکر شود.

## مبحث ۴ — Amortized analysis

وقتی یک عملیات «گاهی گران» است ولی روی میانگین ارزان:

**مثال: `list.append` در Python**
- معمولاً O(1) — فقط یک slot پر می‌شود
- وقتی capacity پر شد → resize به ~1.125x → O(n) یک‌باره
- amortized: هر append سهمش از resizeهای نادر را می‌دهد → **O(1) amortized**

**مثال: `dict` insert** — similar، resize occasionally.

**مثال: union by rank در Union-Find** (جلسهٔ بعدی‌تر) — amortized O(α(n)).

## مبحث ۵ — Space complexity

- in-place algorithms → O(1) extra space
- recursion → call stack space
- hash map → O(n) extra برای lookup

## مبحث ۶ — پیاده‌سازی: complexity classifier

`src/python/classify.py` و `src/typescript/classify.ts`:

با  operation counts برای nهای مختلف، رشد را classify می‌کند:

```python
def classify(counts: list[tuple[int,int]]) -> str:
    # counts = [(n, ops), ...]
    # اگر ops ~ n → 'O(n)'، اگر ~ n² → 'O(n^2)'، و...
```

این به ما امکان می‌دهد empirical complexity را از روی اندازه‌گیری حدس بزنیم — همان کاری که در benchmark واقعی می‌کنیم.

## مبحث ۷ — الگوهای رایج در مصاحبه

- «two nested loops روی n elements» → O(n²)
- «loop که هر بار نصف array را می‌گردد» → O(log n)
- «hash map برای lookup» → O(1) average، O(n) worst
- «sort + binary search» → O(n log n)
- «recursion با branching factor 2 و depth n» → O(2ⁿ)

## کد
- `src/python/classify.py` + `test_classify.py` — classifier + tests
- `src/typescript/classify.ts` + `classify.test.ts` — همان منطق در TS
- `src/bench.py` — benchmark واقعی چند function برای دیدن رشد

**هر دو زبان تست‌های یکسان دارند** — این قرارداد کل ماژول DSA است.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| «O(n) است» بدون اثبات | حدس | جدول رشد را رسم کنید |
| amortized فراموش شد | «append گاهی O(n)» | بگویید O(1) amortized |
| space complexity نادیده | hash map O(n) | space را هم mention کنید |
| average vs worst قاطی | توضیح ناقص | هر سه را بگویید |

## بهترین Practices
- [ ] همیشه complexity را قبل/بعد code بنویسید
- [ ] worst case را گزارش دهید
- [ ] space complexity را فراموش نکنید
- [ ] empirical check با bench برای اطمینان

## جمع‌بندی

Big-O و amortized را آموختید — classifier به شما کمک می‌کند empirical complexity را حدس بزنید.

**جلسهٔ بعدی:** session-52 — Arrays و Strings Basics

## لینک‌های مرتبط
- `dotnet/` — هیچ DSA جداگانه‌ای نیست؛ این ماژول language-agnostic است

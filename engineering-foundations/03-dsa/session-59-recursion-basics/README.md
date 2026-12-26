# جلسهٔ ۵۹ — Recursion Basics

## اهداف یادگیری
- recursion: base case + recursive case
- call stack و trace
- tree recursion
- tail recursion (و محدودیت Python)
- recursion vs iteration — چه زمانی کدام

## پیش‌نیازها
- session-51 (complexity)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — ساختار recursion

هر تابع بازگشتی باید:
1. **base case** — شرط توقف
2. **recursive case** — مسئلهٔ کوچک‌تر را حل کند

```python
def factorial(n):
    if n <= 1: return 1        # base
    return n * factorial(n-1)  # recursive
```

بدون base case → infinite recursion → `RecursionError`.

## مبحث ۲ — Call stack trace

```
factorial(4)
  → 4 * factorial(3)
    → 3 * factorial(2)
      → 2 * factorial(1)
        → 1
```

هر call یک frame روی stack می‌گذارد — stack space = O(depth).

## مبحث ۳ — الگوهای رایج

| الگو | مثال | complexity |
|---|---|---|
| linear recursion | factorial، fibonacci naive | O(n) stack |
| tree recursion | fibonacci با memo، tree traversal | O(2ⁿ) naive / O(n) memo |
| tail recursion | accumulator pattern | همان O(n) ولی Python آن را optimize نمی‌کند! |
| divide & conquer | merge sort، quicksort | O(log n) stack |

## مبحث ۴ — Tail recursion

```python
def factorial_tail(n, acc=1):
    if n <= 1: return acc
    return factorial_tail(n-1, n*acc)   # آخرین عمل call است
```

در Python **tail call optimization وجود ندارد** — stack هنوز O(n). در JS (strict mode) هم نه. در Scala/Haskell بله.

## مبحث ۵ — Recursion vs Iteration

| recursion | iteration |
|---|---|
| طبیعی برای tree/D&C | سریع‌تر، stack overflow ندارد |
| stack space O(depth) | space O(1) معمولاً |
| خواناتر برای بعضی مسائل | پیچیده‌تر برای tree |

قانون: اگر depth کم است (tree با height ~log n) recursion خوب است؛ اگر n بزرگ و linear recursion → iteration.

## مبحث ۶ — پیاده‌سازی

`src/python/recursion.py` و `src/typescript/recursion.ts`:

- `factorial`, `fibonacci` (naive + memoized)
- `power(base, exp)`
- `sum_digits(n)`
- `is_palindrome_rec(s)`
- `binary_search_rec(arr, x)`
- `tree_height` + `max_depth` روی tree ساده
- `merge_sort_rec` (preview divide-conquer)

تست‌های یکسان.

## مبحث ۷ — Memoization

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)
```

Naive fib: O(2ⁿ) → memoized: O(n) time + O(n) space.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| RecursionError | depth زیاد | iteration یا sys.setrecursionlimit (موقت) |
| O(2ⁿ) exponential | naive fib | memoization/DP |
| mutable default arg | `def f(x=[])` | `None` default + init |
| stack overflow در JS | deep recursion | iteration یا trampoline |
| forgetting base case | hang | همیشه base case اول چک شود |

## بهترین Practices
- [ ] base case را اول بنویسید
- [ ] هر recursion باید مسئله را کوچک‌تر کند
- [ ] memoization برای overlapping subproblems
- [ ] depth را در نظر بگیرید — stack limit ~1000 در Python

## جمع‌بندی

Recursion fundamentals را پیاده کردید — پایهٔ برای divide-and-conquer و tree algorithms.

**جلسهٔ بعدی:** session-60 — Divide and Conquer

## لینک‌های مرتبط
- session-60 — merge sort/quick sort (divide & conquer)
- session-66 — tree traversal (tree recursion)

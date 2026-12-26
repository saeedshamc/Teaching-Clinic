# جلسهٔ ۶۰ — Divide and Conquer

## اهداف یادگیری
- الگوی divide & conquer: divide → conquer → combine
- Master Theorem برای recurrence T(n) = aT(n/b) + f(n)
- merge sort و quicksort به‌عنوان نمونه
- memoization vs divide & conquer
- application: closest pair، matrix multiplication (intro)

## پیش‌نیازها
- session-59 (recursion)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — الگو

```
solve(problem):
    if problem is small enough:
        return solve_directly(problem)    # base case
    
    subproblems = divide(problem)          # تقسیم به زیرمسائل کوچک‌تر
    results = [solve(sub) for sub in subproblems]  # conquer (recurse)
    return combine(results)                # ترکیب نتایج
```

## مبحث ۲ — Master Theorem

برای `T(n) = a·T(n/b) + O(n^d)`:

- اگر `d > log_b(a)` → **O(n^d)**
- اگر `d = log_b(a)` → **O(n^d · log n)**
- اگر `d < log_b(a)` → **O(n^(log_b a))**

مثال merge sort: `T(n) = 2T(n/2) + O(n)` → a=2, b=2, d=1, log₂2=1 → d=log_b(a) → **O(n log n)** ✓

## مبحث ۳ — Merge Sort (divide & conquer نمونه)

```python
def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr)//2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]: result.append(left[i]); i += 1
        else: result.append(right[j]); j += 1
    result.extend(left[i:]); result.extend(right[j:])
    return result
```

- T(n) = 2T(n/2) + O(n) → O(n log n)
- Stable sort — 요소های مساوی ترتیبشان حفظ می‌شود
- نیازمند O(n) extra space

## مبحث ۴ — Quicksort (divide & conquer + in-place)

```python
def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr)-1
    if lo < hi:
        p = partition(arr, lo, hi)
        quick_sort(arr, lo, p-1)
        quick_sort(arr, p+1, hi)
    return arr

def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo
    for j in range(lo, hi):
        if arr[j] <= pivot:
            arr[i], arr[j] = arr[j], arr[i]; i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    return i
```

- average O(n log n)، worst O(n²) (pivot بد)
- in-place — O(log n) stack space average
- unstable

## مبحث ۵ — D&C vs DP vs Greedy

| | Divide & Conquer | Dynamic Programming | Greedy |
|---|---|---|---|
| subproblems | مستقل | overlapping | یک انتخاب |
| memoization | معمولاً نه | بله | نه |
| مثال | merge sort | fibonacci، knapsack | activity selection |

## مبحث ۶ — پیاده‌سازی

`src/python/divide_conquer.py` و `src/typescript/divide_conquer.ts`:

- `merge_sort` + `merge`
- `quick_sort` + `partition`
- `power_divide` (fast exponentiation — O(log n))
- `count_inversions` (merge sort variant)
- `closest_pair` (intro — sorted + scan)
- `master_theorem(a, b, d)` — محاسبهٔ complexity

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| quicksort O(n²) | pivot sorted array | random pivot یا median-of-three |
| merge sort space | کپی array | in-place merge (پیچیده) یا linked list |
| stack overflow | recursion depth | iterative یاsys.setrecursionlimit |
| stable vs unstable | partition اشتباه | merge برای stable |

## بهترین Practices
- [ ] merge sort وقتی stability لازم است
- [ ] quicksort وقتی space مهم است (average case)
- [ ] Master Theorem را برای recurrence بنویسید
- [ ] base case کوچک (n≤1) را چک کنید

## جمع‌بندی

Divide & conquer و Master Theorem را آموختید — merge/quick sort پیاده شدند.

**جلسهٔ بعدی:** session-61 — Sorting: Basic Algorithms

## لینک‌های مرتبط
- session-59 — recursion
- session-62 — merge/quick sort deep dive

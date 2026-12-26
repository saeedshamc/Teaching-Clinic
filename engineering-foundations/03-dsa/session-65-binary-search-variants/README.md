# جلسهٔ ۶۵ — Binary Search Variants

## اهداف یادگیری
- lower bound و upper bound
- searching in answer space (predicate-based)
- binary search on rotated/duplicates
- tìm کوچک‌ترین/بزرگ‌ترین satisfying condition

## پیش‌نیازها
- session-64 (searching)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — Lower Bound و Upper Bound

```python
def lower_bound(arr, x):
    """اولین index که arr[i] >= x."""
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] < x: lo = mid + 1
        else: hi = mid
    return lo

def upper_bound(arr, x):
    """اولین index که arr[i] > x."""
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] <= x: lo = mid + 1
        else: hi = mid
    return lo
```

تفاوت با binary search معمولی: `hi = len(arr)` (نه `len-1`) و `lo < hi` (نه `<=`) — نتیجه index است نه element.

## مبحث ۲ —-find-insertion-point

```python
def search_insert(arr, x):
    return lower_bound(arr, x)
# [1,3,5,6], x=5 → 2؛ x=2 → 1؛ x=7 → 4
```

## مبحث ۳ — Binary search on answer space

وقتی array نیست بلکه **answer space** discrete است:

```python
def min_eating_speed(piles, h):
    """Minimum k such that can eat all piles in h hours."""
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h: hi = mid
        else: lo = mid + 1
    return lo
```

الگو: predicate باید **monotonic** باشد (اگر k کار کند، k+1 هم کار می‌کند).

## مبحث ۴ — more answer-space problems

| مسئله | predicate | complexity |
|---|---|---|
| koko eating bananas | hours(k) <= h | O(n log max) |
| capacity to ship | days(cap) <= D | O(n log sum) |
| split array largest sum | pieces(m) <= m | O(n log sum) |
| aggressive cows | min distance | O(n log range) |
| median of two sorted | count condition | O(log(min(m,n))) |

## مبحث ۵ — Duplicates در sorted array

```python
def search_with_dups(arr, x):
    """اولین occurrence با duplicates."""
    lo, hi = 0, len(arr)-1
    while lo <= hi:
        mid = (lo+hi)//2
        if arr[mid] < x: lo = mid+1
        elif arr[mid] > x: hi = mid-1
        else:
            # go left برای اولین
            if mid == 0 or arr[mid-1] != x: return mid
            hi = mid - 1
    return -1
```

## مبحث ۶ — پیاده‌سازی

`src/python/binary_variants.py` و `src/typescript/binary_variants.ts`:

- `lower_bound`, `upper_bound`
- `search_insert`
- `search_with_duplicates`
- `min_eating_speed`
- `split_array_largest_sum`
- `aggressive_cows` (min max distance)
- `median_sorted_arrays` (median of two sorted)

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| infinite loop در lower_bound | `lo=mid` | همیشه `lo=mid+1` یا `hi=mid` |
| off-by-one | `len` vs `len-1` | convention را ثابت نگه دارید |
| non-monotonic predicate | answer space نامعتبر | predicate را verify کنید |
| duplicates | binary search ساده | lower/upper bound |

## بهترین Practices
- [ ] lower/upper bound را برای index-based search به‌خاطر بسپارید
- [ ] answer-space binary search برای optimization problems
- [ ] predicate monotonic را verify کنید

## جمع‌بندی

Binary search variants را پیاده کردید — lower/upper bound و answer-space الگوهای پیشرفته‌اند.

**جلسهٔ بعدی:** session-66 — Trees: Traversal و BST

## لینک‌های مرتبط
- session-64 — searching basics
- session-66 — trees (binary search tree)

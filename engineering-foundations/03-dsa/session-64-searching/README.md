# جلسهٔ ۶۴ — Searching

## اهداف یادگیری
- linear search و binary search
- binary search روی sorted array
- rotated sorted array (pivot point)
- first/last occurrence
- search in 2D matrix
- answer-space binary search

## پیش‌نیازها
- session-63 (sorting — برای sorted input)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Linear Search

```python
def linear_search(arr, x):
    for i, v in enumerate(arr):
        if v == x: return i
    return -1
```

- O(n) — برای unsorted یا کوچک
- ساده، بدون assumption

## مبحث ۲ — Binary Search

نیازمند **sorted** array:

```python
def binary_search(arr, x):
    lo, hi = 0, len(arr)-1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == x: return mid
        if arr[mid] < x: lo = mid + 1
        else: hi = mid - 1
    return -1
```

- O(log n) — هر بار نصف space حذف می‌شود
- iterative بهتر از recursive (space O(1))

## مبحث ۳ — First/Last occurrence

```python
def first_occurrence(arr, x):
    lo, hi, ans = 0, len(arr)-1, -1
    while lo <= hi:
        mid = (lo+hi)//2
        if arr[mid] == x: ans = mid; hi = mid-1   # go left for first
        elif arr[mid] < x: lo = mid+1
        else: hi = mid-1
    return ans
```

- first: وقتی match → `hi = mid-1` (برو چپ برای اولین)
- last: وقتی match → `lo = mid+1` (برو راست برای آخرین)

## مبحث ۴ — Rotated Sorted Array

```python
def search_rotated(arr, x):
    lo, hi = 0, len(arr)-1
    while lo <= hi:
        mid = (lo+hi)//2
        if arr[mid] == x: return mid
        # determine which half is sorted
        if arr[lo] <= arr[mid]:  # left half sorted
            if arr[lo] <= x < arr[mid]: hi = mid-1
            else: lo = mid+1
        else:  # right half sorted
            if arr[mid] < x <= arr[hi]: lo = mid+1
            else: hi = mid-1
    return -1
```

## مبحث ۵ — Search in 2D Matrix

Matrix sorted rows + columns:

```python
def search_2d(matrix, x):
    if not matrix or not matrix[0]: return False
    rows, cols = len(matrix), len(matrix[0])
    r, c = 0, cols-1   # start top-right
    while r < rows and c >= 0:
        if matrix[r][c] == x: return True
        if matrix[r][c] < x: r += 1   # go down
        else: c -= 1                   # go left
    return False
```

## مبحث ۶ — Answer-space binary search

وقتی answer space discrete است (مثلاً «minimum capacity برای ship within D days»):

```python
def ship_within_days(weights, days):
    """Find minimum ship capacity."""
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo+hi)//2
        if days_needed(weights, mid) <= days: hi = mid
        else: lo = mid+1
    return lo
```

## مبحث ۷ — پیاده‌سازی

`src/python/searching.py` و `src/typescript/searching.ts`:

- `linear_search`
- `binary_search`
- `first_occurrence` / `last_occurrence`
- `search_rotated`
- `search_2d`
- `ship_within_days` (answer-space)

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| binary search روی unsorted | assumption غلط | sort کنید یا linear |
| infinite loop | `lo=mid` به‌جای `mid+1` | همیشه حد را حرکت دهید |
| off-by-one در rotated | sorted half تشخیص غلط | carefully trace |
| 2D search از گوشهٔ غلط | start اشتباه | top-right یا bottom-left |
| answer-space بدون monotonic | predicate monotonic نیست | predicate باید monotonic باشد |

## بهترین Practices
- [ ] binary search روی sorted data
- [ ] first/last occurrence با partition
- [ ] rotated array: sorted half را تشخیص دهید
- [ ] answer-space برای optimization problems

## جمع‌بندی

Searching variants را پیاده کردید — binary search و answer-space الگوهای کلیدی‌اند.

**جلسهٔ بعدی:** session-65 — Binary Search Variants

## لینک‌های مرتبط
- session-63 — sorting (پیش‌نیاز sorted)
- session-65 — lower/upper bound variants

# جلسهٔ ۶۱ — Sorting: Basic Algorithms

## اهداف یادگیری
- bubble sort، selection sort، insertion sort
- analysis هر کدام: best/average/worst، stability، in-place
- چه زمانی هر کدام مناسب است
- insertion sort در عمل (برای آرایه‌های کوچک)

## پیش‌نیازها
- session-60 (divide & conquer — برای مقایسه)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Bubble Sort

```python
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(n-1-i):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = True
        if not swapped: break   # early exit اگر sorted
    return arr
```

- O(n²) average/worst، O(n) best (already sorted)
- stable، in-place
- **فقط برای آموزش** — در عمل استفاده نمی‌شود

## مبحث ۲ — Selection Sort

```python
def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i+1, n):
            if arr[j] < arr[min_idx]: min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr
```

- O(n²) همیشه
- unstable، in-place
- حداقل swaps — وقتی swap گران است (memory-bound) بهتر است

## مبحث ۳ — Insertion Sort

```python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]; j = i-1
        while j >= 0 and arr[j] > key:
            arr[j+1] = arr[j]; j -= 1
        arr[j+1] = key
    return arr
```

- O(n²) average/worst، **O(n) best** (already sorted)
- stable، in-place
- **برای آرایه‌های کوچک یا تقریباً sorted عالی است** — TimSort (Python) و DualPivotQuicksort (Java) برای runهای کوچک از آن استفاده می‌کنند

## مبحث ۴ — جدول مقایسه

| | Bubble | Selection | Insertion |
|---|---|---|---|
| best | O(n) | O(n²) | O(n) |
| average | O(n²) | O(n²) | O(n²) |
| worst | O(n²) | O(n²) | O(n²) |
| stable | ✅ | ❌ | ✅ |
| in-place | ✅ | ✅ | ✅ |
| swaps | O(n²) | O(n) | O(n²) |
| applications | teaching | memory-constrained | small/nearly-sorted |

## مبحث ۵ — پیاده‌سازی

`src/python/basic_sorts.py` و `src/typescript/basic_sorts.ts`:

- `bubble_sort`
- `selection_sort`
- `insertion_sort`
- `is_sorted` (verify)
- `count_swaps`/`count_comparisons` — برای analysis

تست‌های یکسان + benchmark کوچک.

## مبحث ۶ — چه زمانی insertion sort؟

- آرایه‌های کوچک (< ~50 element) — overhead کمتری از merge/quick دارد
- nearly sorted data — O(n) می‌شود
- در hybrid sorts (TimSort) به‌عنوان base case

## کد
- هر دو پیاده‌سازی + تست‌های یکسان + counters برای complexity verify

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| bubble sort در prod | O(n²) | insertion برای small، merge/quick برای بزرگ |
| unstable sort در stable نیاز | selection | insertion یا merge |
| insertion sort روی sorted-desc | O(n²) | direction را چک کنید |
| index bug | `n-1-i` | trace کنید روی مثال کوچک |

## بهترین Practices
- [ ] insertion sort برای n کوچک یا nearly sorted
- [ ] bubble/selection فقط برای آموزش — در prod استفاده نکنید
- [ ] stability را در نظر بگیرید
- [ ] counters برای verify complexity

## جمع‌بندی

سه basic sort را با analysis کامل پیاده کردید — insertion sort در عمل برای آرایه‌های کوچک کاربرد دارد.

**جلسهٔ بعدی:** session-62 — Merge Sort و Quick Sort Deep Dive

## لینک‌های مرتبط
- session-60 — divide & conquer
- session-62 — merge/quick sort

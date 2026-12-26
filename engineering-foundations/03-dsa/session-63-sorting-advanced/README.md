# جلسهٔ ۶۳ — Sorting: Advanced (Heap، Counting، Radix)

## اهداف یادگیری
- heap sort: in-place O(n log n)
- counting sort: O(n+k) برای bounded integers
- radix sort: O(d·(n+k)) برای fixed-length keys
- bucket sort: O(n) average برای uniform distribution
- stability و کجا هر کدام کار می‌کند

## پیش‌نیازها
- session-62 (merge/quick)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Heap Sort

```python
def heap_sort(arr):
    a = list(arr); n = len(a)
    # build max heap
    for i in range(n//2-1, -1, -1):
        heapify(a, n, i)
    # extract max one by one
    for end in range(n-1, 0, -1):
        a[0], a[end] = a[end], a[0]
        heapify(a, end, 0)
    return a

def heapify(a, n, i):
    largest = i
    l, r = 2*i+1, 2*i+2
    if l < n and a[l] > a[largest]: largest = l
    if r < n and a[r] > a[largest]: largest = r
    if largest != i:
        a[i], a[largest] = a[largest], a[i]
        heapify(a, n, largest)
```

- O(n log n) guarantee — worst case هم
- **In-place** — O(1) extra space
- unstable
- cache-unfriendly — در عمل merge/quick بهترند

## مبحث ۲ — Counting Sort

برای integers در range محدود `[0, k)`:

```python
def counting_sort(arr):
    if not arr: return []
    k = max(arr)+1
    count = [0]*k
    for x in arr: count[x] += 1
    # prefix sums → positions
    for i in range(1, k): count[i] += count[i-1]
    result = [0]*len(arr)
    for x in reversed(arr):  # stable — reverse برای stability
        count[x] -= 1
        result[count[x]] = x
    return result
```

- O(n + k) — اگر k ~ n → O(n)
- **Stable**
- نیازمند: integer keys، bounded range

## مبحث ۳ — Radix Sort

برای integers با fixed digits (base 10 یا 256):

```python
def radix_sort(arr):
    if not arr: return []
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr
```

- O(d·(n+k)) — d = digits، k = 10 (base)
- Stable (هر pass stable است)
- برای integers/non-negative — برای negative ابتدا offset

## مبحث ۴ — Bucket Sort

برای floats در `[0,1)` با distribution uniform:

```python
def bucket_sort(arr):
    n = len(arr)
    if n == 0: return []
    buckets = [[] for _ in range(n)]
    for x in arr:
        idx = int(x*n)
        buckets[min(idx, n-1)].append(x)
    for b in buckets: b.sort()
    return [x for b in buckets for x in b]
```

- O(n) average، O(n²) worst (همه در یک bucket)
- نیازمند: uniform distribution، comparable keys

## مبحث ۵ — کجا استفاده می‌شود؟

| algorithm | وقتی | چرا |
|---|---|---|
| heap sort | space-critical، guarantee لازم | O(1) space، n log n |
| counting | bounded integers ( ages، test scores) | O(n+k) |
| radix | large integers/strings fixed-length | O(d·n) |
| bucket | floats uniform | O(n) average |
| TimSort (Python) | nearly-sorted data | O(n) best، adaptive |

## مبحث ۶ — پیاده‌سازی

`src/python/advanced_sorts.py` و `src/typescript/advanced_sorts.ts`:

- `heap_sort` + `heapify`
- `counting_sort`
- `radix_sort`
- `bucket_sort`
- `is_sorted` verify

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| counting sort روی floats | assumption integer | radix یا bucket |
| radix sort negative | offset لازم | min را کم کنید یا sign handling |
| bucket sort clustered data | non-uniform | sort داخل bucket O(n²) |
| heap sort کندتر از quick | cache misses | در عمل quick بهتر — heapsort فقط guarantee می‌خواهد |

## بهترین Practices
- [ ] counting/radix برای integer keys با structure
- [ ] bucket برای uniform floats
- [ ] heap sort فقط وقتی O(1) space + n log n guarantee لازم است
- [ ] در عمل built-in sort (TimSort/introsort) بهترین است

## جمع‌بندی

چهار advanced sort را پیاده کردید — هر کدام برای data type و distribution خاصی بهینه‌اند.

**جلسهٔ بعدی:** session-64 — Searching

## لینک‌های مرتبط
- session-69 — heaps برای priority queue
- session-64 — binary search (sort شده لازم دارد)

# جلسهٔ ۶۲ — Merge Sort و Quick Sort Deep Dive

## اهداف یادگیری
- merge sort: stable، O(n log n) تضمینی، bottom-up variant
- quicksort: partition schemes (Lomuto/Hoare)، pivot selection
- مقایسهٔ دقیق + hybrid (introsort)
- sorted-ness exploitation

## پیش‌نیازها
- session-60 (divide & conquer)، 61 (basic sorts)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Merge Sort کامل

```python
def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr)//2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)
```

- **Stable** — elements مساوی ترتیب حفظ می‌شود
- T(n) = 2T(n/2) + O(n) → O(n log n) در همهٔ caseها
- O(n) extra space — می‌تواند با in-place merge به O(1) برسد ولی کندتر
- **Bottom-up variant** — بدون recursion، برای linked list عالی است

## مبحث ۲ — Merge Sort برای Linked List

نکتهٔ کلیدی: برای linked list، finding middle با slow/fast pointers → merge بدون extra array → **O(1) extra space**.

```python
def sort_list(head):
    if not head or not head.next: return head
    # find middle
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next; fast = fast.next.next
    # split
    left, right = head, slow.next
    slow.next = None
    return merge_lists(sort_list(left), sort_list(right))
```

## مبحث ۳ — Quick Sort عمیق

### Partition schemes

**Lomuto** (pivot = آخرین element):
```python
def partition(arr, lo, hi):
    pivot = arr[hi]; i = lo
    for j in range(lo, hi):
        if arr[j] <= pivot: arr[i],arr[j]=arr[j],arr[i]; i+=1
    arr[i],arr[hi]=arr[hi],arr[i]
    return i
```

**Hoare** (pivot = middle، دو pointer از دو طرف):
```python
def partition_hoare(arr, lo, hi):
    pivot = arr[(lo+hi)//2]
    i, j = lo-1, hi+1
    while True:
        i += 1
        while arr[i] < pivot: i += 1
        j -= 1
        while arr[j] > pivot: j -= 1
        if i >= j: return j
        arr[i], arr[j] = arr[j], arr[i]
```

Hoare partition متعادل‌تر است → کمتر worst case.

### Pivot selection

- first/last → O(n²) روی sorted
- **random** → expected O(n log n)
- **median-of-three** → tránh bad cases

### Introsort

Python (`list.sort`) و Java (`Arrays.sort`) از **introsort** استفاده می‌کنند: quicksort شروع می‌شود، اگر depth > 2·log(n) → heapsort (O(n log n) تضمینی)، و برای آرایه‌های کوچک → insertion sort.

## مبحث ۴ — مقایسهٔ نهایی

| | Merge | Quick | Heap |
|---|---|---|---|
| average | n log n | n log n | n log n |
| worst | n log n | n² | n log n |
| stable | ✅ | ❌ | ❌ |
| space | O(n) | O(log n) | O(1) |
| cache-friendly | متوسط | بالا | کم |

## مبحث ۵ — پیاده‌سازی

`src/python/sorts_advanced.py` و `src/typescript/sorts_advanced.ts`:

- `merge_sort` (top-down + bottom-up)
- `merge_sort_linked_list`
- `quick_sort` (Lomuto + Hoare + random pivot)
- `introsort` (quick + insertion for small + depth limit)
- `sort_counting` preview
- `is_sorted` verify

تست‌های یکسان + adversarial input (sorted/reverse/sorted-with-dups).

## مبحث ۶ — stable sort requirement

وقتی keys برابر order مهم است (مثلاً sort by name then by age)، stable sort لازم است → merge sort یا TimSort.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| quicksort O(n²) روی sorted | bad pivot | random/median-of-three |
| stack overflow در quicksort | depth زیاد | tail recursion elimination یا introsort |
| merge sort space | array copy | linked list variant برای O(1) space |
| unstable result | quicksort | merge sort برای stable |

## بهترین Practices
- [ ] production: از built-in sort استفاده کنید (آنها introsort هستند)
- [ ] stable نیاز → merge sort
- [ ] space محدود → quicksort با random pivot
- [ ] adversarial input را تست کنید

## جمع‌بندی

Merge/quick sort را عمیق پوشش دادید — partition schemes، pivot selection، و introsort.

**جلسهٔ بعدی:** session-63 — Sorting: Advanced (Heap/Counting/Radix)

## لینک‌های مرتبط
- session-60 — divide & conquer theory
- session-69 — heaps (برای heapsort)

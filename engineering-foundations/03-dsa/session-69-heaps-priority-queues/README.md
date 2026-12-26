# جلسهٔ ۶۹ — Heaps و Priority Queues

## اهداف یادرسی
- binary heap: min-heap و max-heap
- heapify، push، pop — O(log n)
- heap sort (مرور دوباره)
- k-largest/k-smallest problems
- merge k sorted lists
- top-k frequent

## پیش‌نیازها
- session-58 (priority queue intro)، 63 (heap sort)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Binary Heap

Complete binary tree با heap property:
- **min-heap**: parent ≤ children
- **max-heap**: parent ≥ children

پیاده‌سازی با array: برای node `i`:
- left child: `2i+1`
- right child: `2i+2`
- parent: `(i-1)//2`

## مبحث ۲ — Operations

```python
class MinHeap:
    def __init__(self): self.h=[]
    def push(self,x):
        self.h.append(x);self._sift_up(len(self.h)-1)
    def pop(self):
        if not self.h: return None
        top=self.h[0];last=self.h.pop()
        if self.h: self.h[0]=last;self._sift_down(0)
        return top
    def peek(self): return self.h[0] if self.h else None
    def _sift_up(self,i):
        while i>0:
            p=(i-1)//2
            if self.h[p]<=self.h[i]: break
            self.h[p],self.h[i]=self.h[i],self.h[p];i=p
    def _sift_down(self,i):
        n=len(self.h)
        while True:
            l,r=2*i+1,2*i+2;smallest=i
            if l<n and self.h[l]<self.h[smallest]: smallest=l
            if r<n and self.h[r]<self.h[smallest]: smallest=r
            if smallest==i: break
            self.h[i],self.h[smallest]=self.h[smallest],self.h[i];i=smallest
```

- push/pop: O(log n)
- peek: O(1)
- build heap از array: O(n) — `heapify` bottom-up

## مبحث ۳ — Top-K Problems

```python
def top_k_largest(nums,k):
    """Min-heap of size k — O(n log k)."""
    import heapq
    return heapq.nlargest(k, nums)

def top_k_frequent(nums,k):
    from collections import Counter
    return [x for x,_ in Counter(nums).most_common(k)]
```

برای k کوچک → heap بهتر از sort (O(n log k) vs O(n log n)).

## مبحث ۴ — Merge K Sorted Lists

```python
def merge_k_lists(lists):
    import heapq
    heap=[]
    for i,lst in enumerate(lists):
        if lst: heapq.heappush(heap,(lst[0],i,0))
    result=[]
    while heap:
        val,i,j=heapq.heappop(heap)
        result.append(val)
        if j+1<len(lists[i]):
            heapq.heappush(heap,(lists[i][j+1],i,j+1))
    return result
```

O(total·log k) — k lists.

## مبحث ۵ — Median of stream / sliding window median

Heap pair (max-heap برای lower half + min-heap برای upper half) — median همیشه در دسترس.

## مبحث ۶ — پیاده‌سازی

`src/python/heaps.py` و `src/typescript/heaps.ts`:

- `MinHeap` class (push/pop/peek/heapify)
- `heap_sort` (با heap)
- `top_k_largest`, `top_k_smallest`
- `merge_k_sorted`
- `median_stream` (دو heap)
- `kth_largest`

تست‌های یکسان.

## مبحث ۷ — heapq در Python

Python `heapq` min-heap است — برای max-heap مقادیر را negate کنید. `heapq.heapify` O(n).

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| heap property violation | sift bug | trace کنید روی مثال کوچک |
| O(n) به‌جای O(log n) | sift direction | up برای push، down برای pop |
| k>n | index error | edge case چک |
| merge k lists duplicate index | tuple compare | (val, list_idx, elem_idx) |

## بهترین Practices
- [ ] heap برای top-k و priority queue
- [ ] `heapq` در Python، manual heap در JS
- [ ] O(n) heapify برای bulk build
- [ ] دو heap برای median streaming

## جمع‌بندی

Heaps و priority queues را پیاده کردید — top-k و merge-k-sorted کلید هستند.

**جلسهٔ بعدی:** session-70 — Tries (پایان فاز ۴)

## لینک‌های مرتبط
- session-58 — queue/priority intro
- session-63 — heap sort

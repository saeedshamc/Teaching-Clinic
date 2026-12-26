# جلسهٔ ۵۸ — Queues و Deques

## اهداف یادگیری
- queue ADT: enqueue/dequeue — FIFO
- deque (double-ended queue)
- circular buffer
- monotonic deque برای sliding window max
- priority queue introduction (heap preview)

## پیش‌نیازها
- session-57 (stack)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — Queue

```
enqueue → [front ... back] → dequeue
          FIFO: first in, first out
```

پیاده‌سازی با `collections.deque` در Python (O(1) از هر دو طرف) یا `list` با index pointer.

**نکتهٔ مهم:** Python `list.pop(0)` → O(n) چون همه shift می‌شوند! برای queue واقعی از `deque` استفاده کنید.

## مبحث ۲ — Deque

Double-ended queue — از هر دو طرف push/pop:

```python
from collections import deque
d = deque()
d.append(1)      # right
d.appendleft(0)  # left
d.pop()          # from right
d.popleft()      # from left
```

در JS: array با `push`/`pop`/`shift`/`unshift` — ولی `shift`/`unshift` O(n)!

## مبحث ۳ — Monotonic Deque برای Sliding Window Max

```python
def max_sliding_window(nums, k):
    from collections import deque
    dq = deque()  # indices، مقادیر decreasing
    result = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if dq[0] <= i - k: dq.popleft()  # out of window
        if i >= k - 1: result.append(nums[dq[0]])
    return result
```

هر element یک‌بار وارد و خارج deque می‌شود → **O(n)** به‌جای O(n·k) naive.

## مبحث ۴ — Circular Buffer

Fixed-size buffer که وقتی پر شد از ابتدا overwrite می‌کند:

```python
class CircularBuffer:
    def __init__(self, capacity):
        self.buf = [None]*capacity
        self.head = self.tail = self.size = 0
        self.cap = capacity
    def push(self, x):
        if self.size == self.cap: return False  # یا overwrite
        self.buf[self.tail] = x
        self.tail = (self.tail+1) % self.cap
        self.size += 1
        return True
    def pop(self):
        if self.size == 0: return None
        x = self.buf[self.head]
        self.head = (self.head+1) % self.cap
        self.size -= 1
        return x
```

## مبحث ۵ — Priority Queue intro

Queue که به‌جای FIFO، element با **priority** بالا اول بیرون می‌آید → heap (جلسهٔ ۶۹).

Python: `heapq` — min-heap. JS: manual binary heap یا sorted array (ساده ولی O(n)).

## مبحث ۶ — پیاده‌سازی

`src/python/queues.py` و `src/typescript/queues.ts`:

- `Queue` (با deque/array+pointer)
- `Deque`
- `max_sliding_window` (monotonic deque)
- `CircularBuffer`
- `kth_largest` (با heap — preview)

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| queue با list O(n) | `pop(0)` shift همه | deque استفاده کنید |
| deque TS shift O(n) | array shift | index pointer یا linked list |
| sliding window O(nk) | max() هر window | monotonic deque |
| circular buffer overflow | index naive | modulo arithmetic |
| heap property violation | manual heap bug | از library استفاده کنید |

## بهترین Practices
- [ ] `deque` برای queue در Python — هرگز `list.pop(0)`
- [ ] monotonic deque برای sliding window max/min
- [ ] circular buffer برای fixed-size streaming
- [ ] heapq برای priority queue

## جمع‌بندی

Queue/deque و monotonic deque را پیاده کردید — sliding window max حالا O(n) است.

**جلسهٔ بعدی:** session-59 — Recursion Basics

## لینک‌های مرتبط
- session-57 — stack (dual)
- session-69 — heaps برای priority queue کامل

# جلسهٔ ۸۸ — Segment Trees

## اهداف یادگیری
- segment tree برای range queries
- point update و range update
- lazy propagation برای range updates
- vs prefix sums
- LeetCode range query problems

## پیش‌نیازها
- session-87 (intervals)، 55 (arrays)

## مدت پیشنهادی: ۸۵ دقیقه

## مبحث ۱ — Segment Tree چیست؟

Binary tree روی array — هر node = aggregate (sum, min, max) برای یک range.

```
        [0..5] sum=36
       /        \
   [0..2]      [3..5]
   sum=9       sum=27
   /   \       /   \
 [0..1] [2..2] [3..4] [5..5]
```

- **build**: O(n)
- **query**: O(log n) برای range
- **update**: O(log n) برای point
- **range update**: O(log n) با lazy propagation

## مبحث ۲ — پیاده‌سازی

```python
class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self._build(arr, 1, 0, self.n - 1)

    def _build(self, arr, node, start, end):
        if start == end:
            self.tree[node] = arr[start]
        else:
            mid = (start + end) // 2
            self._build(arr, 2*node, start, mid)
            self._build(arr, 2*node+1, mid+1, end)
            self.tree[node] = self.tree[2*node] + self.tree[2*node+1]

    def query(self, left, right):
        return self._query(1, 0, self.n - 1, left, right)
```

## مبحث ۳ — Lazy Propagation

برای range updates — به‌جای update کردن همهٔ elements، tag pending changes:

```python
def _range_update(self, node, start, end, l, r, val):
    if self.lazy[node]:
        self.tree[node] += self.lazy[node] * (end - start + 1)
        if start != end:
            self.lazy[2*node] += self.lazy[node]
            self.lazy[2*node+1] += self.lazy[node]
        self.lazy[node] = 0
    # ... propagate down
```

## مبحث ۴ — کد

`src/python/segment_tree.py` و `src/typescript/segment_tree.ts`:

- `SegmentTree` — range sum query + point update
- `SegmentTreeLazy` — range update با lazy propagation

تست‌های یکسان: basic query، update، lazy range update.

## مبحث ۵ — Segment Tree vs Others

| | Prefix Sum | Segment Tree | Fenwick Tree |
|---|---|---|---|
| range query | O(1) static | O(log n) | O(log n) |
| point update | O(n) rebuild | O(log n) | O(log n) |
| range update | N/A | O(log n) lazy | O(log n) special |
| memory | O(n) | O(4n) | O(n) |
| complexity | simple | complex | medium |

## مبحث ۶ — Applications

- range sum/min/max queries
- range updates (add/set)
- count of elements in range satisfying condition
- first/last index with property
- histogram problems

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| wrong sum | index mapping bug | node = 2*node, 2*node+1 |
| lazy not propagated | push قبل recurse | push در ابتدای هر function |
| O(n) query | full traversal | pruning با l/r check |
| memory overflow | 4*n برای n بزرگ | iterative segment tree |

## بهترین Practices
- [ ] 1-indexed tree برای simplicity
- [ ] lazy push در ابتدای query/update
- [ ] برای min/max به‌جای sum — combine function را عوض کنید
- [ ] iterative version برای cache efficiency

## جمع‌بندی

Segment tree را با lazy propagation پیاده کردید — برای range queries قدرتمند.

**جلسهٔ بعدی:** session-89 — Fenwick Trees (Binary Indexed Trees)

## لینک‌های مرتبط
- session-87 — intervals (برای range problems)
- session-89 — Fenwick trees (simpler alternative)
- session-63 — sorting (برای offline queries)

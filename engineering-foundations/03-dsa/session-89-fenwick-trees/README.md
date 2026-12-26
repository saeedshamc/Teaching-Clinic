# جلسهٔ ۸۹ — Fenwick Trees (Binary Indexed Trees)

## اهداف یادگیری
- Fenwick tree برای prefix sums
- point update و prefix query در O(log n)
- vs segment tree — ساده‌تر و کم‌حافظه‌تر
- 2D Fenwick برای matrix queries
- applications در competitive programming

## پیش‌نیازها
- session-88 (segment trees — مقایسه)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Fenwick Tree چیست؟

ساختار ساده برای **prefix sum queries** و **point updates**.

```
bit[i] = sum of arr[j] for j in range(i - lowbit(i) + 1, i + 1)
```

- **prefix query**: O(log n)
- **point update**: O(log n)
- **memory**: O(n) — نصف segment tree

## مبحث ۲ — عملیات

### Update (add delta)

```python
def _add(self, idx, delta):
    while idx <= self.n:
        self.bit[idx] += delta
        idx += idx & (-idx)  # lowest set bit
```

### Prefix Query

```python
def query(self, index):
    idx = index + 1
    result = 0
    while idx > 0:
        result += self.bit[idx]
        idx -= idx & (-idx)
    return result
```

## مبحث ۳ — 2D Fenwick

برای matrix range sum queries — همان منطق دوبعدی:

```python
def _add(self, i, j, delta):
    while i <= self.rows:
        jj = j  # مهم: reset jj برای هر i!
        while jj <= self.cols:
            self.bit[i][jj] += delta
            jj += jj & (-jj)
        i += i & (-i)
```

**نکتهٔ مهم:** در 2D باید `jj` را برای هر `i` reset کنید — وگرنه contributions از دست می‌رود.

## مبحث ۴ — کد

`src/python/fenwick.py` و `src/typescript/fenwick.ts`:

- `FenwickTree` — 1D prefix sum + update
- `FenwickTree2D` — 2D matrix queries

تست‌های یکسان.

## مبحث ۵ — Fenwick vs Segment Tree

| | Fenwick | Segment Tree |
|---|---|---|
| prefix query | O(log n) | O(log n) |
| range query | O(log n) prefix diff | O(log n) |
| point update | O(log n) | O(log n) |
| range update | سخت (special cases) | O(log n) lazy |
| memory | O(n) | O(4n) |
| simplicity | ساده‌تر | پیچیده‌تر |
| arbitrary operation | محدود (sum, xor) | هر associative op |

**Fenwick برای:** prefix sums، count inversions، frequency queries.
**Segment tree برای:** range min/max، range updates، complex queries.

## مبحث ۶ — Applications

- prefix sum queries با updates
- count of elements less than x in range
- inversion count (offline)
- 2D range sum queries
- frequency tracking

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| wrong prefix sum | idx off by one | 1-indexed: query(index+1) |
| 2D wrong result | j reset نشد | jj copy برای هر i |
| update not reflected | bit[idx] update missed | idx += idx & -idx loop |
| range query wrong | prefix diff اشتباه | query(r) - query(l-1) |

## بهترین Practices
- [ ] 1-indexed برای simplicity
- [ ] prefix query برای range: query(r) - query(l-1)
- [ ] برای min/max segment tree بهتر
- [ ] 2D: jj reset در inner loop

## جمع‌بندی

Fenwick tree را پیاده کردید — ساده‌تر از segment tree برای prefix sums.

**جلسهٔ بعدی:** session-90 — Advanced Structures و Interview Problems (پایان فاز ۵)

## لینک‌های مرتبط
- session-88 — segment trees (مقایسه)
- session-55 — hashing (برای frequency)
- session-90 — advanced structures

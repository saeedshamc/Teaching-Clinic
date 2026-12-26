# جلسهٔ ۷۷ — Union-Find (Disjoint Set Union) مروردقیق

## اهداف یادگیری
- Union-Find structure و applications
- path compression و union by rank
-near-constant time operations
- LeetCode 721 (Accounts Merge)، 200 (Number of Islands)
-

## پیش‌نیازها
- session-76 (MST با UF)، 55 (hashing)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Union-Find چیست؟

ساختاری برای track کردن partition از elements — dynamic connectivity.

دو عملیات:
- **find(x)**: representative/component root از x
- **union(x, y)**: merge دو component

## مبحث ۲ — Naive vs Optimized

**Naive**: parent pointer بدون optimization → O(n) در worst case.

**Optimized**:
- **Path compression**: find(x) تمام path را به root flatten می‌کند → amortized O(α(n))
- **Union by rank**: tree را balanced نگه می‌دارد → height O(log n)

```python
def find(self, x):
    if self.parent[x] != x:
        self.parent[x] = self.find(self.parent[x])  # path compression
    return self.parent[x]

def union(self, x, y):
    rx, ry = self.find(x), self.find(y)
    if rx == ry: return False
    if self.rank[rx] < self.rank[ry]: rx, ry = ry, rx
    self.parent[ry] = rx
    if self.rank[rx] == self.rank[ry]: self.rank[rx] += 1
    return True
```

**α(n)** = inverse Ackermann — برای همهٔ practical purposes ≤ 4.

## مبحث ۳ — Applications

| مسئله | چطور |
|---|---|
| Number of Islands | grid cells → UF، count components |
| Accounts Merge | emails → UF، group by name |
| Kruskal MST | edges → UF برای cycle check |
| Friend circles | people → UF برای transitive closure |
| Redundant connection | UF برای یافتن edge اضافی |

## مبحث ۴ — کد

`src/python/unionfind.py` و `src/typescript/unionfind.ts`:

- `UnionFind` — find/union/connected/component_size/count_components/get_components
- `accounts_merge` — LeetCode 721

تست‌های یکسان.

## مبحث ۵ — Path Compression مثال

```
قبل: A→B→C→D→E (chain)
find(A): E را برمی‌گرداند و همهٔ nodes را به E وصل می‌کند
بعد: A→E, B→E, C→E, D→E, E→E (star)
```

## مبحث ۶ — NOT استفاده کنید

- elements ثابت و شناخته‌شده → adjacency matrix یا sorted array بهتر
- need iterate over elements in order → UF ندارد
- dynamic connectivity ولی با weights → weighted UF variant

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| infinite recursion در find | cycle در parent | path compression درست |
| wrong component | union بدون find | همیشه find قبل union |
| memory leak | elements حذف نمی‌شوند | UF برای append-only است |
| duplicate unions | union(x,x) | check rx==ry return False |

## بهترین Practices
- [ ] path compression + union by rank همیشه
- [ ] find قبل از هر operation
- [ ] برای grid problems: 2D index = r*cols+c
- [ ] get_components برای grouping

## جمع‌بندی

Union-Find را با optimizations پیاده کردید — برای connectivity problems فوق‌العاده است.

**جلسهٔ بعدی:** session-78 — Dynamic Programming Intro

## لینک‌های مرتبط
- session-76 — MST (Kruskal با UF)
- session-55 — hashing (برای groups)
- session-78 — DP intro

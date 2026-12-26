# جلسهٔ ۷۶ — Minimum Spanning Trees: Kruskal و Prim

## اهداف یادگیری
- MST چیست و چه زمانی لازم است
- Kruskal با Union-Find
- Prim با priority queue
- مقایسه و انتخاب
- real-world: network design، clustering

## پیش‌نیازها
- session-71 (graph)، 69 (heap)، 74 (topo)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — MST چیست؟

**Minimum Spanning Tree**: زیرمجموعه‌ای از edges که:
- همهٔ vertices را connect کند
- cycle نداشته باشد (tree)
- مجموع weights حداقل باشد

برای connected undirected weighted graph — همیشه وجود دارد و یکتا نیست (اگر weights تکراری).

## مبحث ۲ — Kruskal's Algorithm

```
1. همهٔ edges را بر اساس weight sort کنید
2. برای هر edge (u,v,w):
   اگر u و v در یک component نیستند (Union-Find):
       edge را به MST اضافه کنید
       union(u, v)
3. ادامه تا V-1 edge
```

**O(E log E)** — sort dominates.

```python
def kruskal(graph):
    edges = sorted([(w,u,v) for u in graph.nodes for v,w in graph.adj[u]])
    uf = UnionFind()
    mst = []
    for w,u,v in edges:
        if uf.union(u,v):
            mst.append((u,v,w))
    return mst
```

## مبحث ۳ — Prim's Algorithm

```
1. start node را در MST قرار دهید
2. همهٔ edges از MST به خارج را در min-heap بگذارید
3. کوچک‌ترین edge را pop کنید — اگر node جدید است اضافه کنید
4. edges جدید از node اضافه‌شده را push کنید
5. تا همهٔ nodes در MST باشند
```

**O(E log V)** با heap.

```python
def prim(graph, start):
    in_mst = {start}
    pq = [(w, start, v) for v,w in graph.adj[start]]
    heapq.heapify(pq)
    mst = []
    while pq:
        w,u,v = heapq.heappop(pq)
        if v in in_mst: continue
        in_mst.add(v); mst.append((u,v,w))
        for nv,nw in graph.adj[v]:
            if nv not in in_mst:
                heapq.heappush(pq,(nw,v,nv))
    return mst
```

## مبحث ۴ — مقایسه

| | Kruskal | Prim |
|---|---|---|
| approach | edge-centric | vertex-centric |
| data structure | sort + Union-Find | heap |
| time | O(E log E) | O(E log V) |
| best for | sparse graphs | dense graphs |
| disconnected | forest | per-component |

## مبحث ۵ — کد

`src/python/mst.py` و `src/typescript/mst.ts`:

- `UnionFind` — با path compression و union by rank
- `kruskal` — sorted edges + UF
- `prim` — heap-based

تست‌های یکسان: basic MST، هر دو الگوریتم، disconnected graph.

## مبحث ۶ — کاربردها

- **Network design**: حداقل کابل برای اتصال همهٔ شهرها
- **Clustering**: single-linkage clustering
- **Approximation**: TSP، Steiner tree
- **Image segmentation**: minimum spanning tree روی pixels

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cycle در MST | UF check فراموش | union قبل return check |
| duplicate edges | adjacency تکراری | dedupe یا weight min |
| disconnected graph | MST ناقص | per-component یا error |
| negative weights | MST هنوز کار می‌کند | Kruskal/Prim با negative OK |

## بهترین Practices
- [ ] Union-Find با path compression برای Kruskal
- [ ] heap برای Prim
- [ ] sorted edges یک‌بار برای Kruskal
- [ ] برای dense graphs Prim بهتر

## جمع‌بندی

MST را با هر دو Kruskal و Prim پیاده کردید — برای network design و clustering.

**جلسهٔ بعدی:** session-77 — Union-Find (مرور عمیق)

## لینک‌های مرتبط
- session-71 — graph intro
- session-69 — heaps (برای Prim)
- session-77 — Union-Find detail

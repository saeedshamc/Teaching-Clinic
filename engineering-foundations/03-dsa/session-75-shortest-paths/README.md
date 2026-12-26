# جلسهٔ ۷۵ — Shortest Paths: Dijkstra و Bellman-Ford

## اهداف یادگیری
- Dijkstra برای non-negative weights
- Bellman-Ford برای negative weights + cycle detection
- Floyd-Warshall برای all-pairs
- مقایسه و انتخاب الگوریتم
- LeetCode networking problems

## پیش‌نیازها
- session-71 (graph)، 72 (BFS)، 69 (heap)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — کدام الگوریتم؟

| | BFS | Dijkstra | Bellman-Ford | Floyd-Warshall |
|---|---|---|---|---|
| weights | unweighted | non-negative | any | any |
| source | single/multi | single | single | all pairs |
| time | O(V+E) | O((V+E)log V) | O(VE) | O(V³) |
| negative cycle | N/A | invalid | detect | detect |

## مبحث ۲ — Dijkstra

```
dist[start] = 0, others = ∞
pq = [(0, start)]
while pq:
    (d, u) = pq.pop_min()
    if u visited: continue
    visited.add(u)
    for (v, w) in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            pq.push((dist[v], v))
```

**شرط:** همهٔ weights ≥ 0 — در غیر این صورت ممکن است node با dist موقتاً بزرگ زودتر pop شود.

## مبحث ۳ — Bellman-Ford

```
dist[*] = ∞, dist[start] = 0
repeat V-1 times:
    for each edge (u,v,w):
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
# V-1 relaxation کافی است چون longest simple path حداکثر V-1 edge دارد
# یک بار دیگر relax → اگر تغییری شد negative cycle
```

## مبحث ۴ — Floyd-Warshall

```
dist[i][j] = weight(i,j) or ∞
for k in nodes:
    for i in nodes:
        for j in nodes:
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
```

**O(V³)** — برای all-pairs در dense graphs.

## مبحث ۵ — کد

`src/python/shortest.py` و `src/typescript/shortest.ts`:

- `dijkstra` — single source shortest (non-negative)
- `dijkstra_path` — path reconstruction
- `bellman_ford` — negative weights + cycle detect
- `floyd_warshall` — all-pairs

تست‌های یکسان: basic Dijkstra، path finding، negative weights، cycle detection، all-pairs.

## مبحث ۶ — LeetCode patterns

- **Network Delay Time** (743): Dijkstra از source
- **Cheapest Flights** (787): Bellman-Ford یا Dijkstra با stop limit
- **Floyd-Warshall**: transitive closure، all-pairs
- **0-1 BFS**: weights 0/1 → deque به‌جای heap

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Dijkstra با negative | assumption نقض | Bellman-Ford |
| negative cycle infinite | dist → -∞ | detect و گزارش |
| O(V³) برای sparse | Floyd-Warshall | Dijkstra per source |
| disconnected nodes | dist=∞ | در result به‌صورت null برگردان |

## بهترین Practices
- [ ] Dijkstra برای most cases (non-negative)
- [ ] Bellman-Ford برای negative weights
- [ ] Floyd-Warshall فقط برای small dense graphs
- [ ] heap برای Dijkstra efficiency

## جمع‌بندی

سه الگوریتم shortest path را پیاده کردید — انتخاب بر اساس weight type و graph size.

**جلسهٔ بعدی:** session-76 — Minimum Spanning Trees (Kruskal و Prim)

## لینک‌های مرتبط
- session-71 — graph intro
- session-72 — BFS (unweighted shortest)
- session-69 — heaps (برای Dijkstra)

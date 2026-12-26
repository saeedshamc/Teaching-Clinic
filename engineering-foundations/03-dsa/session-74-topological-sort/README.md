# جلسهٔ ۷۴ — Topological Sort (مرور عمیق)

## اهداف یادگیری
- Kahn's algorithm (BFS-based)
- DFS-based topo sort مقایسه
- cycle detection در DAG
- real-world: build systems، task scheduling
- LeetCode 207 (Course Schedule)

## پیش‌نیازها
- session-73 (DFS، cycle detection)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Topological Sort چیست؟

برای **DAG** (Directed Acyclic Graph) — ترتیب nodes طوری که برای هر edge `u→v`، node `u` قبل از `v` باشد.

کاربرد: build order (npm install dependencies)، task scheduling، course prerequisites.

## مبحث ۲ — Kahn's Algorithm (BFS)

```
1. in_degree هر node را حساب کنید
2. همهٔ nodes با in_degree=0 را در queue بگذارید
3. هر node را pop کنید، به order اضافه کنید
4. برای هر neighbor: in_degree-- ; اگر صفر شد enqueue
5. اگر order.size != V → cycle وجود دارد
```

```python
def topo_sort_kahn(graph):
    in_degree = {node: 0 for node in graph.nodes}
    for u in graph.nodes:
        for v, _ in graph.adj[u]:
            in_degree[v] += 1
    q = deque([n for n in graph.nodes if in_degree[n] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v, _ in graph.adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return order if len(order) == len(graph.nodes) else None
```

**O(V+E)** — اگر همه پردازش شوند topological order معتبر است.

## مبحث ۳ — DFS-based

```
1. DFS روی همهٔ nodes
2. هر node را بعد از processing همهٔ neighbors به stack اضافه کنید (post-order)
3. stack را reverse کنید
```

```python
def topo_sort_dfs(graph):
    visited = set()
    stack = []
    def _dfs(u):
        visited.add(u)
        for v, _ in graph.adj[u]:
            if v not in visited:
                _dfs(v)
        stack.append(u)  # post-order
    for node in graph.nodes:
        if node not in visited:
            _dfs(node)
    return stack[::-1]
```

## مبحث ۴ — Cycle Detection

اگر Kahn's تمام nodes را پردازش نکند → cycle وجود دارد.

```python
def has_cycle(graph):
    order = topo_sort_kahn(graph)
    return order is None
```

برای پیدا کردن خود cycle از DFS با coloring استفاده کنید (session-73).

## مبحث ۵ — کد

`src/python/topo.py` و `src/typescript/topo.ts`:

- `topo_sort_kahn` — BFS-based، None اگر cycle
- `topo_sort_dfs` — DFS-based
- `course_schedule` — LeetCode 207: آیا می‌توانیم همهٔ courses را بگذرانیم؟
- `find_cycle` — پیدا کردن cycle path

## مبحث ۶ — مقایسه

| | Kahn's | DFS-based |
|---|---|---|
| data structure | queue | stack |
| cycle detect | natural (order.size<V) | نیاز به coloring |
| memory | O(V) in_degree | O(V) visited+stack |
| deterministic | بله (queue order) | بستگی به adjacency order |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cycle در DAG فرضی | input cycle دارد | Kahn's None برمی‌گرداند — چک کنید |
| duplicate edges | in_degree دوبرابر | dedupe edges یا set adjacency |
| self-loop | u→u | in_degree هرگز صفر نمی‌شود → cycle |
| disconnected | چند component | همهٔ nodes را initial کنید |

## بهترین Practices
- [ ] Kahn's برای cycle detection راحت‌تر
- [ ] DFS برای when you also need post-order info
- [ ] in_degree map را قبل initialize کنید
- [ ] duplicate edges را قبل dedupe کنید

## جمع‌بندی

Topological sort را با هر دو روش پیاده کردید — برای build systems و scheduling حیاتی است.

**جلسهٔ بعدی:** session-75 — Shortest Paths (Dijkstra و Bellman-Ford)

## لینک‌های مرتبط
- session-73 — DFS (topo sort با DFS)
- session-72 — BFS (برای unweighted shortest)
- session-75 — Dijkstra

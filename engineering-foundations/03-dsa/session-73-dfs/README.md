# جلسهٔ ۷۳ — DFS (Depth-First Search)

## اهداف یادگیری
- DFS با recursion و iterative stack
- topological sort با DFS
- cycle detection با coloring
- DFS بهتر از BFS است
- O(V+E) complexity

## پیش‌نیازها
- session-71 (graph intro)، 72 (BFS)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — DFS algorithm

```
DFS(G, u):
    visited.add(u)
    for each neighbor v of u:
        if v not in visited:
            DFS(G, v)
```

مثل maze: همیشه یک مسیر را تا انتها می‌روید، بعد backtrack.

## مبحث ۲ — Recursive vs Iterative

**Recursive** (ساده ولی stack overflow risk):
```python
def _dfs(u):
    seen.add(u); order.append(u)
    for v, _ in graph.adj[u]:
        if v not in seen: _dfs(v)
```

**Iterative** (explicit stack — برای depth زیاد):
```python
stack = [start]
while stack:
    u = stack.pop()
    if u in seen: continue
    seen.add(u); order.append(u)
    for v, _ in reversed(graph.adj[u]):  # reverse برای ترتیب درست
        if v not in seen: stack.append(v)
```

## مبحث ۳ — Topological Sort

برای DAG (Directed Acyclic Graph) — ترتیب build dependencies.

```
DFS post-order → reverse → topological order
```

```python
def dfs_topological_sort(graph):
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

مثال: `A→B→C` و `A→D→C` → topo: `[A, B/D, D/B, C]`.

## مبحث ۴ — Cycle Detection

سه رنگ:
- **WHITE**: unvisited
- **GRAY**: در recursion stack فعلی
- **BLACK**: fully processed

```python
def dfs_cycle_detect(graph):
    color = defaultdict(lambda: WHITE)
    def _dfs(u):
        color[u] = GRAY
        for v, _ in graph.adj[u]:
            if color[v] == GRAY: return True  # back edge
            if color[v] == WHITE and _dfs(v): return True
        color[u] = BLACK
        return False
    ...
```

## مبحث ۵ — کد

`src/python/dfs.py` و `src/typescript/dfs.ts`:

- `dfs_recursive` / `dfs_iterative` — traversal
- `dfs_has_path` — connectivity (نه shortest)
- `dfs_cycle_detect` — cycle detection با coloring
- `dfs_topological_sort` — topo sort برای DAG

تست‌های یکسان.

## مبحث ۶ — DFS vs BFS

| | BFS | DFS |
|---|---|---|
| data structure | queue | stack |
| shortest path | ✅ unweighted | ❌ |
| memory | O(width) | O(depth) |
| use case | shortest path | topo sort، cycle detect، maze |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| stack overflow | recursion depth زیاد | iterative با explicit stack |
| cycle در topo sort | graph cyclic | اول cycle detect کنید |
| visited check بعد از pop | duplicate processing | check قبل از push یا با seen at pop |
| order اشتباه iterative | neighbors reverse نشده | reversed() برای deterministic order |

## بهترین Practices
- [ ] iterative برای production (بدون recursion limit)
- [ ] coloring برای cycle detection
- [ ] post-order append برای topo sort
- [ ] visited check قبل از enqueue برای efficiency

## جمع‌بندی

DFS را با recursion و iterative پیاده کردید — topological sort و cycle detection کلید هستند.

**جلسهٔ بعدی:** session-74 — Topological Sort (مرور عمیق)

## لینک‌های مرتبط
- session-71 — graph intro
- session-72 — BFS
- session-60 — divide and conquer (recursion)

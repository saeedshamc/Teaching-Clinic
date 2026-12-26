# جلسهٔ ۷۲ — BFS (Breadth-First Search)

## اهداف یادگیری
- BFS با queue — level-by-level traversal
- shortest path در unweighted graph
- shortest path در unweighted grid
- connected components با BFS
- O(V+E) complexity

## پیش‌نیازها
- session-71 (graph intro)، 58 (queue)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — BFS algorithm

```
BFS(G, start):
    visited = {start}
    queue = [start]
    while queue not empty:
        u = queue.dequeue()
        for each neighbor v of u:
            if v not in visited:
                visited.add(v)
                queue.enqueue(v)
```

## مبحث ۲ — چرا queue؟

FIFO تضمین می‌کند nodeهای هم‌level قبل از nodeهای level بعدی پردازش شوند → **shortest path** در unweighted graph.

## مبحث ۳ — پیاده‌سازی

```python
def bfs(graph, start):
    seen = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v, _ in graph.adj[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return order
```

## مبحث ۴ — Shortest path با BFS

```python
def bfs_shortest_path(graph, start, end):
    parent = {start: None}
    seen = {start}
    q = deque([start])
    while q:
        u = q.popleft()
        for v, _ in graph.adj[u]:
            if v not in seen:
                seen.add(v)
                parent[v] = u
                if v == end:
                    # reconstruct path
                    path = [v]
                    while path[-1] != start:
                        path.append(parent[path[-1]])
                    return path[::-1]
                q.append(v)
    return None
```

## مبحث ۵ — BFS در Grid

```python
def bfs_grid(grid, start, end):
    """Shortest path in grid avoiding obstacles (0=open, 1=wall)."""
    rows, cols = len(grid), len(grid[0])
    q = deque([(start[0], start[1], 0)])  # (r, c, dist)
    seen = {(start[0], start[1])}
    dirs = [(0,1),(0,-1),(1,0),(-1,0)]
    while q:
        r, c, d = q.popleft()
        if (r,c) == end: return d
        for dr,dc in dirs:
            nr,nc = r+dr, c+dc
            if 0<=nr<rows and 0<=nc<cols and grid[nr][nc]==0 and (nr,nc) not in seen:
                seen.add((nr,nc)); q.append((nr,nc,d+1))
    return -1
```

## مبحث ۶ — کد

`src/python/bfs.py` و `src/typescript/bfs.ts`:

- `bfs` — traversal order
- `bfs_levels` — nodeها به‌صورت level برگردان
- `bfs_shortest_path` — path reconstruction با parent map
- `bfs_distances` — فاصله از start به همه

تست‌های یکسان: traversal، levels، shortest path، distances.

## مبحث ۷ — استفاده‌ها

- shortest path unweighted (مترو، گام‌های حداقل)
- connected components
- shortest path در grid (maze solving)
- social network distance (degrees of separation)
- web crawler (crawl level by level)

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| infinite loop | visited set فراموش | قبل از enqueue چک کنید |
| shortest path غلط | DFS به‌جای BFS | BFS برای unweighted shortest |
| memory زیاد | queue بزرگ | deque با popleft O(1) |
| disconnected nodes | فقط reachable‌ها | components جداگانه |

## بهترین Practices
- [ ] `deque` برای O(1) popleft
- [ ] visited set قبل از enqueue
- [ ] parent map برای path reconstruction
- [ ] levels برای level-by-level processing

## جمع‌بندی

BFS را با queue پیاده کردید — shortest path در unweighted graphs کلید است.

**جلسهٔ بعدی:** session-73 — DFS (Depth-First Search)

## لینک‌های مرتبط
- session-71 — graph intro
- session-73 — DFS
- session-56 — linked lists (stack برای DFS iterative)

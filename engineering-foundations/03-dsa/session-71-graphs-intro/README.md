# جلسهٔ ۷۱ — Graphs: Introduction

## اهداف یادگیری
- graph چیست و کجا استفاده می‌شود
- adjacency list vs adjacency matrix
- directed vs undirected، weighted vs unweighted
- representation در Python و TypeScript
- traversal پایه (BFS/DFS preview)

## پیش‌نیازها
- session-55 (hashing)، 57 (stack)، 58 (queue)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Graph چیست؟

Graph = مجموعه‌ای از **vertices (nodes)** و **edges** بین آن‌ها.

کاربردها: شبکه‌های اجتماعی، نقشه‌ها، dependency graphs، compiler، recommendation systems.

## مبحث ۲ — نمایش Graph

### Adjacency List (پیاده‌سازی ما)

```python
g.adj[u] = [(v1, w1), (v2, w2), ...]
```

| | Adjacency List | Adjacency Matrix |
|---|---|---|
| space | O(V + E) | O(V²) |
| add edge | O(1) | O(1) |
| find neighbors | O(degree) | O(V) scan |
| best for | sparse graphs | dense graphs |

## مبحث ۳ — انواع Graph

- **Directed (digraph)**: edge یک‌طرفه — `A → B`
- **Undirected**: edge دوطرفه — `A — B`
- **Weighted**: هر edge وزن دارد
- **Cyclic/Acyclic**: cycle دارد یا نه
- **Connected**: همهٔ vertexها reachable

## مبحث ۴ — عملیات پایه

```python
class Graph:
    def __init__(self):
        self.adj = defaultdict(list)
        self.nodes = set()
    def add_edge(self, u, v, weight=1): ...
    def add_undirected(self, u, v, weight=1): ...
    def has_path(self, start, end): ...  # BFS
    def connected_components(self): ...
```

## مبحث ۵ — کد

`src/python/graphs.py` و `src/typescript/graphs.ts`:

- `Graph` class — adjacency list
- `build_from_edges(n, edges)` — ساخت از edge list
- `has_path(g, start, end)` — BFS connectivity
- `connected_components(g)` — پیدا کردن componentهای مجزا

تست‌های یکسان: basic operations، undirected، path finding، components.

## مبحث ۶ — نمایش‌های دیگر

- **Edge list**: `[(u,v,w), ...]` — ساده برای ذخیره
- **Adjacency matrix**: `matrix[i][j]` — برای dense graphs
- **Incidence matrix**: rows=edges، cols=vertices — برای sparse theoretical

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| self-loop فراموش شده | add_edge بدون check | در add_edge چک کنید u!=v اگر لازم |
| duplicate edges | adjacency list append | set برای neighbors یا check before add |
| memory زیاد | adjacency matrix برای sparse | adjacency list |
| direction اشتباه | undirected vs directed | spec را چک کنید |

## بهترین Practices
- [ ] adjacency list برای بیشتر موارد
- [ ] `defaultdict` یا `Map` برای auto-init
- [ ] weight را tuple با neighbor نگه دارید
- [ ] nodes set را جدا نگه دارید برای iteration

## جمع‌بندی

Graph را با adjacency list پیاده کردید — BFS/DFS در جلسات بعدی.

**جلسهٔ بعدی:** session-72 — BFS (Breadth-First Search)

## لینک‌های مرتبط
- session-55 — hashing (برای visited set)
- session-72 — BFS
- session-73 — DFS

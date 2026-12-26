class UnionFind:
    def __init__(self):
        self.parent = {}
        self.rank = {}
    def find(self, x):
        if x not in self.parent:
            self.parent[x] = x; self.rank[x] = 0
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry: return False
        if self.rank[rx] < self.rank[ry]: rx, ry = ry, rx
        self.parent[ry] = rx
        if self.rank[rx] == self.rank[ry]: self.rank[rx] += 1
        return True

def kruskal(graph):
    """Kruskal's MST — sort edges, add if no cycle. O(E log E)."""
    edges = []
    for u in graph.nodes:
        for v, w in graph.adj[u]:
            if str(u) < str(v) or (isinstance(u,(int,float)) and isinstance(v,(int,float)) and u < v):
                edges.append((w, u, v))
    edges.sort()
    uf = UnionFind()
    mst_edges = []
    total_weight = 0
    for w, u, v in edges:
        if uf.union(u, v):
            mst_edges.append((u, v, w))
            total_weight += w
    return mst_edges, total_weight

def prim(graph, start):
    """Prim's MST — grow tree from start. O(E log V) with heap."""
    import heapq
    in_mst = {start}
    pq = []
    for v, w in graph.adj[start]:
        heapq.heappush(pq, (w, start, v))
    mst_edges = []
    total_weight = 0
    while pq:
        w, u, v = heapq.heappop(pq)
        if v in in_mst: continue
        in_mst.add(v)
        mst_edges.append((u, v, w))
        total_weight += w
        for nv, nw in graph.adj[v]:
            if nv not in in_mst:
                heapq.heappush(pq, (nw, v, nv))
    return mst_edges, total_weight

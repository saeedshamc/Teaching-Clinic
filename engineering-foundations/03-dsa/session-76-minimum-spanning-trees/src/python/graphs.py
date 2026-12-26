from collections import defaultdict, deque

class Graph:
    """Adjacency list graph — directed by default."""
    def __init__(self):
        self.adj = defaultdict(list)  # node -> list of (neighbor, weight)
        self.nodes = set()

    def add_node(self, node):
        self.nodes.add(node)
        if node not in self.adj: self.adj[node] = []

    def add_edge(self, u, v, weight=1):
        self.add_node(u); self.add_node(v)
        self.adj[u].append((v, weight))

    def add_undirected(self, u, v, weight=1):
        self.add_edge(u, v, weight)
        self.add_edge(v, u, weight)

    def neighbors(self, node):
        return self.adj[node]

    def has_node(self, node):
        return node in self.nodes

    def degree(self, node):
        return len(self.adj[node])

    def vertices(self):
        return self.nodes

def build_from_edges(n, edges):
    """n vertices 0..n-1, edges = [(u,v,w),...] — undirected."""
    g = Graph()
    for i in range(n): g.add_node(i)
    for u, v, w in edges:
        g.add_undirected(u, v, w)
    return g

def has_path(g, start, end):
    """BFS connectivity check."""
    if start == end: return True
    seen = {start}
    q = deque([start])
    while q:
        u = q.popleft()
        for v, _ in g.adj[u]:
            if v == end: return True
            if v not in seen:
                seen.add(v); q.append(v)
    return False

def connected_components(g):
    seen = set()
    comps = []
    for node in g.nodes:
        if node in seen: continue
        comp = []
        q = deque([node]); seen.add(node)
        while q:
            u = q.popleft(); comp.append(u)
            for v, _ in g.adj[u]:
                if v not in seen:
                    seen.add(v); q.append(v)
        comps.append(comp)
    return comps

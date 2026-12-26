import heapq
from collections import defaultdict

def dijkstra(graph, start):
    """Dijkstra's algorithm — single source shortest paths (non-negative weights)."""
    dist = {start: 0}
    pq = [(0, start)]
    visited = set()
    while pq:
        d, u = heapq.heappop(pq)
        if u in visited: continue
        visited.add(u)
        for v, w in graph.adj[u]:
            if v not in visited and d + w < dist.get(v, float('inf')):
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

def dijkstra_path(graph, start, end):
    """Shortest path with weights — returns (path, distance)."""
    dist = {start: 0}
    parent = {start: None}
    pq = [(0, start)]
    visited = set()
    while pq:
        d, u = heapq.heappop(pq)
        if u in visited: continue
        visited.add(u)
        if u == end: break
        for v, w in graph.adj[u]:
            if v not in visited and d + w < dist.get(v, float('inf')):
                dist[v] = d + w
                parent[v] = u
                heapq.heappush(pq, (dist[v], v))
    if end not in dist: return None, float('inf')
    path = [end]
    while path[-1] != start:
        path.append(parent[path[-1]])
    return path[::-1], dist[end]

def bellman_ford(graph, start):
    """Bellman-Ford — handles negative weights, detects negative cycles."""
    dist = {node: float('inf') for node in graph.nodes}
    dist[start] = 0
    # relax all edges V-1 times
    for _ in range(len(graph.nodes) - 1):
        changed = False
        for u in graph.nodes:
            if dist[u] == float('inf'): continue
            for v, w in graph.adj[u]:
                if dist[u] + w < dist.get(v, float('inf')):
                    dist[v] = dist[u] + w
                    changed = True
        if not changed: break
    # check for negative cycles
    for u in graph.nodes:
        if dist[u] == float('inf'): continue
        for v, w in graph.adj[u]:
            if dist[u] + w < dist.get(v, float('inf')):
                return None, True  # negative cycle detected
    return dist, False

def floyd_warshall(graph):
    """Floyd-Warshall — all-pairs shortest paths. O(V³)."""
    nodes = list(graph.nodes)
    idx = {n: i for i, n in enumerate(nodes)}
    n = len(nodes)
    INF = float('inf')
    dist = [[INF] * n for _ in range(n)]
    for i in range(n): dist[i][i] = 0
    for u in graph.nodes:
        for v, w in graph.adj[u]:
            dist[idx[u]][idx[v]] = min(dist[idx[u]][idx[v]], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    # convert back to dict
    result = {}
    for i, u in enumerate(nodes):
        result[u] = {}
        for j, v in enumerate(nodes):
            result[u][v] = dist[i][j] if dist[i][j] != INF else None
    return result

from collections import deque

def bfs(graph, start):
    """BFS traversal — returns order visited."""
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

def bfs_levels(graph, start):
    """Returns list of levels (each level = list of nodes)."""
    seen = {start}
    q = deque([start])
    levels = []
    while q:
        level = []
        for _ in range(len(q)):
            u = q.popleft()
            level.append(u)
            for v, _ in graph.adj[u]:
                if v not in seen:
                    seen.add(v); q.append(v)
        levels.append(level)
    return levels

def bfs_shortest_path(graph, start, end):
    """Shortest path in unweighted graph — returns list of nodes or None."""
    if start == end: return [start]
    seen = {start}
    parent = {start: None}
    q = deque([start])
    while q:
        u = q.popleft()
        for v, _ in graph.adj[u]:
            if v not in seen:
                seen.add(v); parent[v] = u
                if v == end:
                    path = [v]
                    while path[-1] != start:
                        path.append(parent[path[-1]])
                    return path[::-1]
                q.append(v)
    return None

def bfs_distances(graph, start):
    """Distance (in edges) from start to every reachable node."""
    dist = {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v, _ in graph.adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist

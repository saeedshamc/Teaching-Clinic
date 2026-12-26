import sys
from collections import defaultdict

def dfs_recursive(graph, start):
    """DFS traversal — recursive. Returns order visited."""
    seen = set()
    order = []
    def _dfs(u):
        seen.add(u)
        order.append(u)
        for v, _ in graph.adj[u]:
            if v not in seen:
                _dfs(v)
    _dfs(start)
    return order

def dfs_iterative(graph, start):
    """DFS traversal — iterative with explicit stack."""
    seen = set()
    order = []
    stack = [start]
    while stack:
        u = stack.pop()
        if u in seen: continue
        seen.add(u)
        order.append(u)
        # push neighbors in reverse for consistent order
        for v, _ in reversed(graph.adj[u]):
            if v not in seen:
                stack.append(v)
    return order

def dfs_has_path(graph, start, end):
    """DFS path existence — NOT shortest path."""
    if start == end: return True
    seen = {start}
    stack = [start]
    while stack:
        u = stack.pop()
        for v, _ in graph.adj[u]:
            if v == end: return True
            if v not in seen:
                seen.add(v); stack.append(v)
    return False

def dfs_cycle_detect(graph):
    """Detect cycle in directed graph — returns True if cycle exists."""
    WHITE, GRAY, BLACK = 0, 1, 2
    color = defaultdict(lambda: WHITE)
    def _dfs(u):
        color[u] = GRAY
        for v, _ in graph.adj[u]:
            if color[v] == GRAY:
                return True  # back edge → cycle
            if color[v] == WHITE and _dfs(v):
                return True
        color[u] = BLACK
        return False
    for node in graph.nodes:
        if color[node] == WHITE:
            if _dfs(node):
                return True
    return False

def dfs_topological_sort(graph):
    """Topological sort via DFS — for DAG only."""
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

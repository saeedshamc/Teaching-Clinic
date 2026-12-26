from collections import deque, defaultdict

def topo_sort_kahn(graph):
    """Kahn's algorithm — BFS-based topo sort. Returns order or None if cycle."""
    in_degree = {node: 0 for node in graph.nodes}
    for u in graph.nodes:
        for v, _ in graph.adj[u]:
            in_degree[v] = in_degree.get(v, 0) + 1
    q = deque([n for n in graph.nodes if in_degree.get(n, 0) == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v, _ in graph.adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return order if len(order) == len(graph.nodes) else None

def topo_sort_dfs(graph):
    """DFS-based topo sort — returns order or raises on cycle."""
    visited = set()
    stack = []
    def _dfs(u):
        visited.add(u)
        for v, _ in graph.adj[u]:
            if v not in visited:
                _dfs(v)
        stack.append(u)
    for node in graph.nodes:
        if node not in visited:
            _dfs(node)
    return stack[::-1]

def topo_sort_with_cycle_check(graph):
    """Returns (order, has_cycle)."""
    order = topo_sort_kahn(graph)
    return (order, order is None)

def course_schedule(num_courses, prerequisites):
    """LeetCode 207 — can finish all courses? Returns True if no cycle."""
    g = defaultdict(list)
    in_degree = [0] * num_courses
    for pre, course in prerequisites:
        g[pre].append(course)
        in_degree[course] += 1
    q = deque([i for i in range(num_courses) if in_degree[i] == 0])
    count = 0
    while q:
        u = q.popleft()
        count += 1
        for v in g[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return count == num_courses

def find_cycle(graph):
    """Returns a cycle path if exists, else None."""
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {n: WHITE for n in graph.nodes}
    parent = {}
    def _dfs(u):
        color[u] = GRAY
        for v, _ in graph.adj[u]:
            if color[v] == GRAY:
                # found cycle — reconstruct
                cycle = [v, u]
                cur = u
                while cur != v and cur in parent:
                    cur = parent[cur]
                    cycle.append(cur)
                return cycle[::-1]
            if color[v] == WHITE:
                parent[v] = u
                result = _dfs(v)
                if result: return result
        color[u] = BLACK
        return None
    for node in graph.nodes:
        if color[node] == WHITE:
            result = _dfs(node)
            if result: return result
    return None

class UnionFind:
    """Union-Find (Disjoint Set Union) with path compression + union by rank."""
    def __init__(self, elements=None):
        self.parent = {}
        self.rank = {}
        self.size = {}
        if elements:
            for e in elements:
                self.parent[e] = e
                self.rank[e] = 0
                self.size[e] = 1

    def add(self, x):
        if x not in self.parent:
            self.parent[x] = x
            self.rank[x] = 0
            self.size[x] = 1

    def find(self, x):
        self.add(x)
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]

    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry: return False
        # union by rank
        if self.rank[rx] < self.rank[ry]:
            rx, ry = ry, rx
        self.parent[ry] = rx
        self.size[rx] += self.size[ry]
        if self.rank[rx] == self.rank[ry]:
            self.rank[rx] += 1
        return True

    def connected(self, x, y):
        return self.find(x) == self.find(y)

    def component_size(self, x):
        return self.size[self.find(x)]

    def count_components(self):
        return len({self.find(x) for x in self.parent})

    def get_components(self):
        comps = {}
        for x in self.parent:
            root = self.find(x)
            comps.setdefault(root, []).append(x)
        return list(comps.values())

def accounts_merge(accounts):
    """LeetCode 721 — merge accounts by shared email. Returns list of merged groups."""
    uf = UnionFind()
    email_to_name = {}
    for account in accounts:
        name = account[0]
        first_email = account[1]
        uf.add(first_email)
        for email in account[1:]:
            uf.add(email)
            uf.union(first_email, email)
            email_to_name[email] = name
    # group by root
    groups = {}
    for email in uf.parent:
        root = uf.find(email)
        groups.setdefault(root, []).append(email)
    # add names
    result = []
    for root, emails in groups.items():
        name = email_to_name.get(emails[0], "")
        result.append([name] + sorted(emails))
    return result

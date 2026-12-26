class FenwickTree:
    """Binary Indexed Tree — prefix sum queries and point updates. O(log n)."""
    def __init__(self, arr):
        self.n = len(arr)
        self.bit = [0] * (self.n + 1)  # 1-indexed
        for i, val in enumerate(arr):
            self._add(i + 1, val)

    def _add(self, idx, delta):
        while idx <= self.n:
            self.bit[idx] += delta
            idx += idx & (-idx)  # lowest set bit

    def update(self, index, delta):
        """Add delta to arr[index]."""
        self._add(index + 1, delta)

    def set(self, index, value):
        """Set arr[index] = value (need current value)."""
        # for simplicity, we track via query
        current = self.query(index, index)
        self.update(index, value - current)

    def query(self, index):
        """Prefix sum [0, index] inclusive."""
        idx = index + 1
        result = 0
        while idx > 0:
            result += self.bit[idx]
            idx -= idx & (-idx)
        return result

    def range_query(self, left, right):
        """Sum in [left, right] inclusive."""
        if left == 0:
            return self.query(right)
        return self.query(right) - self.query(left - 1)

class FenwickTree2D:
    """2D Fenwick tree for matrix range sum queries."""
    def __init__(self, matrix):
        self.rows = len(matrix)
        self.cols = len(matrix[0]) if matrix else 0
        self.bit = [[0] * (self.cols + 1) for _ in range(self.rows + 1)]
        for i in range(self.rows):
            for j in range(self.cols):
                self._add(i + 1, j + 1, matrix[i][j])

    def _add(self, i, j, delta):
        while i <= self.rows:
            jj = j
            while jj <= self.cols:
                self.bit[i][jj] += delta
                jj += jj & (-jj)
            i += i & (-i)

    def update(self, row, col, delta):
        self._add(row + 1, col + 1, delta)

    def query(self, row, col):
        """Prefix sum [0..row][0..col]."""
        i, j = row + 1, col + 1
        result = 0
        while i > 0:
            jj = j
            while jj > 0:
                result += self.bit[i][jj]
                jj -= jj & (-jj)
            i -= i & (-i)
        return result

    def range_query(self, r1, c1, r2, c2):
        """Sum in rectangle [r1..r2][c1..c2]."""
        return (self.query(r2, c2) -
                (self.query(r1 - 1, c2) if r1 > 0 else 0) -
                (self.query(r2, c1 - 1) if c1 > 0 else 0) +
                (self.query(r1 - 1, c1 - 1) if r1 > 0 and c1 > 0 else 0))

def subsets(nums):
    """All subsets (power set) — O(2^n)."""
    result = []
    def backtrack(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result

def permutations(nums):
    """All permutations — O(n!)."""
    result = []
    def backtrack(path, used):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if not used[i]:
                used[i] = True
                path.append(nums[i])
                backtrack(path, used)
                path.pop()
                used[i] = False
    backtrack([], [False] * len(nums))
    return result

def combination_sum(candidates, target):
    """Find combinations summing to target (reuse allowed)."""
    result = []
    candidates.sort()
    def backtrack(start, remaining, path):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining: break
            path.append(candidates[i])
            backtrack(i, remaining - candidates[i], path)  # i not i+1: reuse
            path.pop()
    backtrack(0, target, [])
    return result

def n_queens(n):
    """N-Queens — place n queens on n×n board without attacks."""
    result = []
    cols = set()
    diag1 = set()  # r + c
    diag2 = set()  # r - c
    def backtrack(row, path):
        if row == n:
            result.append(path[:])
            return
        for col in range(n):
            if col in cols or (row + col) in diag1 or (row - col) in diag2:
                continue
            cols.add(col); diag1.add(row + col); diag2.add(row - col)
            path.append(col)
            backtrack(row + 1, path)
            path.pop()
            cols.remove(col); diag1.remove(row + col); diag2.remove(row - col)
    backtrack(0, [])
    return result

def generate_parentheses(n):
    """All valid parenthesis strings of length 2n."""
    result = []
    def backtrack(path, open_count, close_count):
        if len(path) == 2 * n:
            result.append(path)
            return
        if open_count < n:
            backtrack(path + '(', open_count + 1, close_count)
        if close_count < open_count:
            backtrack(path + ')', open_count, close_count + 1)
    backtrack('', 0, 0)
    return result

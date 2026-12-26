def matrix_chain_order(dims):
    """Min cost to multiply chain of matrices. dims[i] = rows of matrix i, cols of matrix i+1."""
    n = len(dims) - 1  # number of matrices
    # dp[i][j] = min cost to multiply matrices i..j
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                cost = dp[i][k] + dp[k+1][j] + dims[i] * dims[k+1] * dims[j+1]
                dp[i][j] = min(dp[i][j], cost)
    return dp[0][n-1]

def burst_balloons(nums):
    """Max coins bursting balloons. nums has virtual 1s at ends."""
    arr = [1] + nums + [1]
    n = len(arr)
    # dp[i][j] = max coins for bursting balloons i..j (exclusive ends)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for i in range(n - length):
            j = i + length
            for k in range(i + 1, j):
                dp[i][j] = max(dp[i][j],
                              dp[i][k] + dp[k][j] + arr[i] * arr[k] * arr[j])
    return dp[0][n-1]

def tsp_bitmask(dist):
    """Traveling Salesman — min cost visit all cities once. O(n² * 2^n)."""
    n = len(dist)
    if n <= 1: return 0
    # dp[mask][i] = min cost to visit cities in mask ending at city i
    size = 1 << n
    dp = [[float('inf')] * n for _ in range(size)]
    dp[1][0] = 0  # start at city 0
    for mask in range(size):
        for i in range(n):
            if not (mask & (1 << i)) or dp[mask][i] == float('inf'):
                continue
            for j in range(n):
                if mask & (1 << j): continue
                new_mask = mask | (1 << j)
                dp[new_mask][j] = min(dp[new_mask][j],
                                     dp[mask][i] + dist[i][j])
    # return to start
    full_mask = size - 1
    return min(dp[full_mask][i] + dist[i][0] for i in range(n))

def partition_k_equal(nums, k):
    """Can nums be partitioned into k equal-sum subsets?"""
    total = sum(nums)
    if total % k != 0: return False
    target = total // k
    nums.sort(reverse=True)
    if nums[0] > target: return False
    buckets = [0] * k
    def backtrack(i):
        if i == len(nums): return True
        seen = set()
        for b in range(k):
            if buckets[b] in seen: continue  # skip duplicate bucket states
            if buckets[b] + nums[i] <= target:
                seen.add(buckets[b])
                buckets[b] += nums[i]
                if backtrack(i + 1): return True
                buckets[b] -= nums[i]
        return False
    return backtrack(0)

def max_sum_rectangle(matrix):
    """Max sum rectangle in 2D matrix — O(rows² * cols)."""
    if not matrix or not matrix[0]: return 0
    rows, cols = len(matrix), len(matrix[0])
    max_sum = 0
    # for each pair of rows, compute column sums and Kadane
    for top in range(rows):
        col_sums = [0] * cols
        for bottom in range(top, rows):
            for c in range(cols):
                col_sums[c] += matrix[bottom][c]
            # Kadane on col_sums
            cur = max_sum_rect = col_sums[0]
            for c in range(1, cols):
                cur = max(col_sums[c], cur + col_sums[c])
                max_sum_rect = max(max_sum_rect, cur)
            max_sum = max(max_sum, max_sum_rect)
    return max_sum

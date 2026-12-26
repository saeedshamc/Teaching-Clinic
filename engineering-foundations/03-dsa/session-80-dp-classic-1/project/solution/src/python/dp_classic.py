def longest_increasing_subsequence(nums):
    """LIS length — O(n²) DP. Returns length."""
    if not nums: return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

def lis_binary_search(nums):
    """LIS length — O(n log n) with binary search on tails."""
    import bisect
    tails = []
    for num in nums:
        idx = bisect.bisect_left(tails, num)
        if idx == len(tails):
            tails.append(num)
        else:
            tails[idx] = num
    return len(tails)

def longest_common_subsequence(s1, s2):
    """LCS length — O(m*n)."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

def edit_distance(s1, s2):
    """Minimum edits (insert/delete/replace) to convert s1 to s2."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]

def max_subarray(nums):
    """Kadane's algorithm — max sum subarray. O(n)."""
    if not nums: return 0
    max_sum = cur_sum = nums[0]
    for num in nums[1:]:
        cur_sum = max(num, cur_sum + num)
        max_sum = max(max_sum, cur_sum)
    return max_sum

def max_product_subarray(nums):
    """Max product subarray — track max and min (negative flips)."""
    if not nums: return 0
    max_prod = min_prod = nums[0]
    result = nums[0]
    for num in nums[1:]:
        candidates = [num, max_prod * num, min_prod * num]
        max_prod = max(candidates)
        min_prod = min(candidates)
        result = max(result, max_prod)
    return result

def unique_paths(m, n):
    """Unique paths from (0,0) to (m-1,n-1) moving right/down."""
    dp = [[1] * n for _ in range(m)]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i-1][j] + dp[i][j-1]
    return dp[m-1][n-1]

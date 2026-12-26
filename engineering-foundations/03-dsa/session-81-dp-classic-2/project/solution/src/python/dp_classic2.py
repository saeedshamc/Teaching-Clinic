def word_break(s, word_dict):
    """Can s be segmented into dict words? O(n^2) DP."""
    words = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]

def min_word_break(s, word_dict):
    """Minimum number of words to break s. -1 if impossible."""
    words = set(word_dict)
    dp = [float('inf')] * (len(s) + 1)
    dp[0] = 0
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] != float('inf') and s[j:i] in words:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[len(s)] if dp[len(s)] != float('inf') else -1

def is_palindrome(s):
    return s == s[::-1]

def longest_palindromic_substring(s):
    """Longest palindromic substring — expand around center."""
    if not s: return ""
    def expand(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1; right += 1
        return s[left+1:right]
    best = ""
    for i in range(len(s)):
        # odd length
        p1 = expand(i, i)
        # even length
        p2 = expand(i, i+1)
        best = max(best, p1, p2, key=len)
    return best

def palindrome_partitioning_min_cuts(s):
    """Minimum cuts for palindrome partitioning."""
    n = len(s)
    # is_pal[i][j] = is s[i:j+1] palindrome
    is_pal = [[False]*n for _ in range(n)]
    for i in range(n):
        is_pal[i][i] = True
    for length in range(2, n+1):
        for i in range(n - length + 1):
            j = i + length - 1
            is_pal[i][j] = (s[i] == s[j] and
                           (length == 2 or is_pal[i+1][j-1]))
    # dp[i] = min cuts for s[:i]
    dp = [float('inf')] * (n + 1)
    dp[0] = -1  # so dp[i] = 0 for first palindrome
    for i in range(1, n + 1):
        for j in range(i):
            if is_pal[j][i-1]:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[n]

def max_profit_job_scheduling(startTime, endTime, profit):
    """Max profit scheduling non-overlapping jobs."""
    n = len(startTime)
    jobs = sorted(zip(startTime, endTime, profit), key=lambda x: x[1])
    # dp[i] = max profit using jobs up to i
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        s, e, p = jobs[i-1]
        # find latest job that ends before s
        j = i - 1
        while j > 0 and jobs[j-1][1] > s:
            j -= 1
        dp[i] = max(dp[i-1], dp[j] + p)
    return dp[n]

def min_cost_to_buy_seats(n, reservations):
    """LeetCode variant — min cost to buy k consecutive seats."""
    # Simplified: find min sum of k consecutive non-reserved
    reserved = set()
    for r in reservations:
        for seat in range(r[1], r[2]+1):
            reserved.add(seat)
    best = float('inf')
    k = 2  # example: need 2 consecutive
    for i in range(1, n - k + 2):
        if all(seat not in reserved for seat in range(i, i+k)):
            cost = sum(i + j for j in range(k))  # simplified cost
            best = min(best, cost)
    return best if best != float('inf') else -1

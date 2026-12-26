from functools import lru_cache

def fib_naive(n):
    """Exponential — O(2^n). DO NOT USE for large n."""
    if n <= 1: return n
    return fib_naive(n-1) + fib_naive(n-2)

def fib_memo(n):
    """Top-down memoization — O(n) time, O(n) space."""
    @lru_cache(maxsize=None)
    def _fib(k):
        if k <= 1: return k
        return _fib(k-1) + _fib(k-2)
    return _fib(n)

def fib_dp(n):
    """Bottom-up DP — O(n) time, O(1) space."""
    if n <= 1: return n
    a, b = 0, 1
    for _ in range(2, n+1):
        a, b = b, a + b
    return b

def climbing_stairs(n):
    """Climb n stairs taking 1 or 2 steps — same as fib."""
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n+1):
        a, b = b, a + b
    return b

def house_robber(nums):
    """Max money robbing non-adjacent houses."""
    if not nums: return 0
    if len(nums) == 1: return nums[0]
    prev2, prev1 = nums[0], max(nums[0], nums[1])
    for i in range(2, len(nums)):
        prev2, prev1 = prev1, max(prev1, prev2 + nums[i])
    return prev1

def min_cost_climbing_stairs(cost):
    """Min cost to reach top (index len(cost))."""
    if len(cost) == 1: return cost[0]
    a, b = cost[0], cost[1]
    for i in range(2, len(cost)):
        a, b = b, min(a, b) + cost[i]
    return min(a, b)

def decode_ways(s):
    """Decode ways — '12' can be 'AB' or 'L'."""
    if not s or s[0] == '0': return 0
    prev2, prev1 = 1, 1
    for i in range(1, len(s)):
        cur = prev1 if s[i] != '0' else 0
        if 10 <= int(s[i-1:i+1]) <= 26:
            cur += prev2
        prev2, prev1 = prev1, cur
    return prev1

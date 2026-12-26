def knapsack_01(weights, values, capacity):
    """0/1 knapsack — each item at most once. O(n*capacity)."""
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(capacity + 1):
            dp[i][w] = dp[i-1][w]  # skip item i-1
            if weights[i-1] <= w:
                dp[i][w] = max(dp[i][w], dp[i-1][w-weights[i-1]] + values[i-1])
    return dp[n][capacity]

def knapsack_01_space(weights, values, capacity):
    """Space-optimized 0/1 knapsack — O(capacity) space."""
    dp = [0] * (capacity + 1)
    for i in range(len(weights)):
        for w in range(capacity, weights[i]-1, -1):  # reverse for 0/1
            dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
    return dp[capacity]

def unbounded_knapsack(weights, values, capacity):
    """Unbounded knapsack — each item unlimited. O(n*capacity)."""
    dp = [0] * (capacity + 1)
    for w in range(1, capacity + 1):
        for i in range(len(weights)):
            if weights[i] <= w:
                dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
    return dp[capacity]

def subset_sum(nums, target):
    """Can we make target sum from subset? O(n*target)."""
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for s in range(target, num-1, -1):
            if dp[s-num]:
                dp[s] = True
    return dp[target]

def coin_change(coins, amount):
    """Minimum coins to make amount. Returns -1 if impossible."""
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a-coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1

def coin_change_ways(coins, amount):
    """Number of ways to make amount."""
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a-coin]
    return dp[amount]

# راه‌حل‌ها — جلسهٔ ۷۸

۱. memoization cache hit؛ DP iterative — هر دو O(n).
۲. trace: f(10)=55 (fib relation).
۳. house_robber: prev2+nums[i] vs prev1 — max.
۴. '230': '0' invalid → 0 ways.
۵. coin_change: dp[i]=min(dp[i-coins[j]]+1) for all j — O(n*coins).
۶. LIS: dp[i]=max(dp[j]+1) for j<i where nums[j]<nums[i] — O(n²) یا O(n log n) با binary search.

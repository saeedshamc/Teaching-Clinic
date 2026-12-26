# راه‌حل‌ها — جلسهٔ ۱۹

۱. trace: dp table — item 0+1 → weight 5 value 7.
۲. subset_sum: dp[9] True (4+5 or 2+3+4).
۳. coin_change: 3+3 یا 1+1+4 → 2 coins.
۴. ways: dp با coin outer loop — 11 ways.
۵. partition: sum باید even، سپس subset_sum(nums, sum//2).
۶. minimum_effort: برای هر element، cost = diff با قبلی — DP روی sorted.

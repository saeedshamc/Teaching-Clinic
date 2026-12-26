# جلسهٔ ۱۹ — DP: Knapsack Problems

## اهداف یادگیری
- 0/1 knapsack با 2D و 1D DP
- unbounded knapsack
- subset sum
- coin change (min coins و ways)
- space optimization برای knapsack

## پیش‌نیازها
- session-78 (DP intro)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — 0/1 Knapsack

هر item حداکثر یک‌بار — capacity محدود.

```
dp[i][w] = max value با اولین i item و capacity w

dp[i][w] = max(
    dp[i-1][w],                    # skip item i
    dp[i-1][w-weight[i]] + value[i]  # take item i
)
```

**O(n × capacity)** time و space.

### Space optimization — O(capacity)

```python
dp = [0] * (capacity + 1)
for i in range(n):
    for w in range(capacity, weights[i]-1, -1):  # reverse!
        dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
```

**نکتهٔ مهم:** reverse loop برای 0/1 — در غیر این صورت item دوبار استفاده می‌شود.

## مبحث ۲ — Unbounded Knapsack

هر item نامحدود — forward loop:

```python
dp = [0] * (capacity + 1)
for w in range(1, capacity + 1):
    for i in range(n):
        if weights[i] <= w:
            dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
```

**Forward loop** چون می‌توانیم همان item را دوباره برداریم.

## مبحث ۳ — Subset Sum

آیا می‌توانیم target sum بسازیم؟

```python
dp = [False] * (target + 1)
dp[0] = True
for num in nums:
    for s in range(target, num-1, -1):  # reverse برای 0/1
        if dp[s-num]:
            dp[s] = True
return dp[target]
```

## مبحث ۴ — Coin Change

**Minimum coins**:
```python
dp = [inf] * (amount + 1)
dp[0] = 0
for a in range(1, amount + 1):
    for coin in coins:
        if coin <= a:
            dp[a] = min(dp[a], dp[a-coin] + 1)
```

**Number of ways**:
```python
dp = [0] * (amount + 1)
dp[0] = 1
for coin in coins:  # coin outer loop → combinations not permutations
    for a in range(coin, amount + 1):
        dp[a] += dp[a-coin]
```

## مبحث ۵ — کد

`src/python/knapsack.py` و `src/typescript/knapsack.ts`:

- `knapsack_01` — 2D version
- `knapsack_01_space` — 1D optimized
- `unbounded_knapsack` — unlimited items
- `subset_sum` — boolean check
- `coin_change` — min coins
- `coin_change_ways` — count ways

تست‌های یکسان.

## مبحث ۶ — الگوهای مشابه

| مسئله | الگو |
|---|---|
| partition equal subset sum | subset_sum با target=sum/2 |
| target sum | dp با sum offset |
| minimum effort | variant knapsack |
| rod cutting | unbounded knapsack variant |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| item دوبار استفاده | forward loop در 0/1 | reverse loop |
| ways اشتباه | coin inner loop | coin outer loop برای combinations |
| memory زیاد | 2D برای n بزرگ | 1D space optimization |
| impossible برنگشت | dp[amount]=inf | check و return -1 |

## بهترین Practices
- [ ] 0/1: reverse loop برای space opt
- [ ] unbounded: forward loop
- [ ] coin change ways: coin outer loop
- [ ] subset sum برای partition problems

## جمع‌بندی

Knapsack family را پیاده کردید — الگوی اصلی برای DP optimization problems.

**جلسهٔ بعدی:** session-80 — DP Classic Problems 1

## لینک‌های مرتبط
- session-78 — DP intro
- session-80 — DP classic 1
- session-59 — recursion (برای top-down variant)

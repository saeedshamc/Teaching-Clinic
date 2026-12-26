# جلسهٔ ۸۲ — DP: Interval و Bitmask DP

## اهداف یادگیری
- Interval DP: matrix chain multiplication، burst balloons
- Bitmask DP: TSP با bitmask
- Partition problems با backtracking + DP
- Max sum rectangle (Kadane 2D)
- انتخاب روش DP درست

## پیش‌نیازها
- session-78 (DP intro)، 80-81 (classic DP)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — Interval DP

برای problems که subproblem = contiguous interval `[i,j]`.

```
dp[i][j] = بهترین جواب برای interval i..j
dp[i][j] = max/min over k in [i,j):
    combine(dp[i][k], dp[k+1][j], k)
```

### Matrix Chain Multiplication

```python
dp[i][j] = min cost برای multiply matrices i..j
for k in range(i,j):
    dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1])
```

### Burst Balloons

```python
# dp[i][j] = max coins برای burst balloons i..j
# k = آخرین balloon که burst می‌شود در این بازه
for k in range(i+1, j):
    dp[i][j] = max(dp[i][j], dp[i][k] + dp[k][j] + arr[i]*arr[k]*arr[j])
```

## مبحث ۲ — Bitmask DP

برای problems با n≤20 که state = subset → `dp[mask][last]`.

### TSP

```python
dp[mask][i] = min cost برای visit کردن cities در mask، ending at city i
transition: dp[mask][i] + dist[i][j] → dp[mask|1<<j][j]
```

**O(n² × 2^n)** — فقط برای n≤20 عملی است.

## مبحث ۳ — Partition to K Equal Subsets

Backtracking + pruning:
- sort descending
- skip duplicate bucket states
- bucket sum ≤ target

```python
def partition_k_equal(nums, k):
    total = sum(nums)
    if total % k: return False
    target = total // k
    nums.sort(reverse=True)
    buckets = [0] * k
    def backtrack(i):
        if i == len(nums): return True
        seen = set()
        for b in range(k):
            if buckets[b] in seen: continue
            if buckets[b] + nums[i] <= target:
                seen.add(buckets[b])
                buckets[b] += nums[i]
                if backtrack(i+1): return True
                buckets[b] -= nums[i]
        return False
    return backtrack(0)
```

## مبحث ۴ — Max Sum Rectangle

```python
# for each pair of rows (top, bottom):
# compute column sums → Kadane's → max subarray = max rectangle
for top in range(rows):
    col_sums = [0] * cols
    for bottom in range(top, rows):
        for c in range(cols):
            col_sums[c] += matrix[bottom][c]
        # Kadane on col_sums
```

**O(rows² × cols)**.

## مبحث ۵ — کد

`src/python/dp_interval.py` و `src/typescript/dp_interval.ts`:

- `matrix_chain_order` — interval DP
- `burst_balloons` — interval DP
- `tsp_bitmask` — bitmask DP
- `partition_k_equal` — backtracking + pruning
- `max_sum_rectangle` — 2D Kadane

تست‌های یکسان.

## مبحث ۶ — انتخاب DP type

| نوع | چه زمانی |
|---|---|
| 1D | sequence، string |
| 2D grid | matrix، paths |
| interval | contiguous range problems |
| bitmask | subset/permute n≤20 |
| tree DP | tree structures |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| bitmask برای n>20 | 2^n memory | branch and bound یا approximation |
| interval O(n³) | triple loop | برای n>500 مراقب |
| partition exponential | بدون pruning | sort + duplicate check |
| matrix chain wrong order | k range اشتباه | k in [i,j) نه [i,j] |

## بهترین Practices
- [ ] interval DP برای "best partition" problems
- [ ] bitmask فقط برای n≤20
- [ ] partition: sort descending + pruning
- [ ] max sum rectangle: row pairs + Kadane

## جمع‌بندی

Interval و bitmask DP را پیاده کردید — برای hard problems ضروری است.

**جلسهٔ بعدی:** session-83 — Greedy Algorithms

## لینک‌های مرتبط
- session-78 — DP intro
- session-85 — backtracking patterns (برای partition)
- session-74 — topo sort (برای scheduling)

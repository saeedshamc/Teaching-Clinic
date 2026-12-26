# جلسهٔ ۸۰ — DP Classic Problems 1: LIS، LCS، Edit Distance

## اهداف یادگیری
- Longest Increasing Subsequence (O(n²) و O(n log n))
- Longest Common Subsequence
- Edit Distance (Levenshtein)
- Kadane's algorithm (max subarray)
- Max product subarray
- Unique paths in grid

## پیش‌نیازها
- session-78 (DP intro)، 79 (knapsack)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — Longest Increasing Subsequence

**O(n²) DP**:
```python
dp[i] = طول LIS که با nums[i] تمام می‌شود
for i: for j<i: if nums[j]<nums[i]: dp[i]=max(dp[i],dp[j]+1)
```

**O(n log n)** — patience sorting با binary search:
```python
tails = []  # کوچک‌ترین ending value برای هر length
for num in nums:
    idx = bisect_left(tails, num)
    if idx == len(tails): tails.append(num)
    else: tails[idx] = num
return len(tails)
```

## مبحث ۲ — Longest Common Subsequence

```python
dp[i][j] = LCS length برای s1[:i] و s2[:j]
if s1[i-1]==s2[j-1]: dp[i][j] = dp[i-1][j-1]+1
else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
```

**O(m*n)** — برای string similarity، diff algorithms.

## مبحث ۳ — Edit Distance (Levenshtein)

```python
dp[i][j] = min edits برای s1[:i] → s2[:j]
if s1[i-1]==s2[j-1]: dp[i][j] = dp[i-1][j-1]
else: dp[i][j] = 1 + min(dp[i-1][j],   # delete
                        dp[i][j-1],   # insert
                        dp[i-1][j-1]) # replace
```

## مبحث ۴ — Kadane's Algorithm

```python
def max_subarray(nums):
    max_sum = cur_sum = nums[0]
    for num in nums[1:]:
        cur_sum = max(num, cur_sum + num)  # start new یا extend
        max_sum = max(max_sum, cur_sum)
    return max_sum
```

**O(n)** — single pass.

## مبحث ۵ — Max Product Subarray

```python
def max_product_subarray(nums):
    max_prod = min_prod = nums[0]
    result = nums[0]
    for num in nums[1:]:
        candidates = [num, max_prod*num, min_prod*num]  # negative flip!
        max_prod = max(candidates)
        min_prod = min(candidates)
        result = max(result, max_prod)
    return result
```

**نکته:** باید min را هم track کنیم چون negative × negative = positive.

## مبحث ۶ — کد

`src/python/dp_classic.py` و `src/typescript/dp_classic.ts`:

- `longest_increasing_subsequence` — O(n²)
- `lis_binary_search` — O(n log n)
- `longest_common_subsequence` — LCS
- `edit_distance` — Levenshtein
- `max_subarray` — Kadane
- `max_product_subarray` — product variant
- `unique_paths` — grid DP

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| LIS O(n²) برای n بزرگ | nested loop | binary search variant |
| edit distance memory | 2D table | 1D space opt |
| max product اشتباه | min track نکردن | هر دو max و min |
| unique paths overflow | factorial | DP به‌جای combinatorics |

## بهترین Practices
- [ ] LIS: binary search برای n>1000
- [ ] LCS/edit distance برای string problems
- [ ] Kadane برای max subarray variants
- [ ] grid DP برای path counting

## جمع‌بندی

شش classic DP problem را پیاده کردید — این‌ها basis برای سخت‌ترها هستند.

**جلسهٔ بعدی:** session-81 — DP Classic Problems 2

## لینک‌های مرتبط
- session-78 — DP intro
- session-79 — knapsack
- session-80 — DP classic 1 (این جلسه)

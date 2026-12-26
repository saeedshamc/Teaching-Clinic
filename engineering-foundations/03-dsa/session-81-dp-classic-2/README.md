# جلسهٔ ۸۱ — DP Classic Problems 2: Word Break، Palindrome، Job Scheduling

## اهداف یادگیری
- Word Break با DP
- Minimum word break
- Longest palindromic substring
- Palindrome partitioning min cuts
- Max profit job scheduling
- DP روی strings و intervals

## پیش‌نیازها
- session-78 (DP intro)، 80 (classic 1)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — Word Break

```python
def word_break(s, word_dict):
    words = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]
```

**O(n²)** — برای هر position چک کن آیا prefix قابل break است.

## مبحث ۲ — Minimum Word Break

```python
def min_word_break(s, word_dict):
    dp = [inf] * (len(s) + 1)
    dp[0] = 0
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] != inf and s[j:i] in words:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[len(s)]
```

## مبحث ۳ — Longest Palindromic Substring

**Expand around center** — O(n²):
```python
def expand(left, right):
    while left >= 0 and right < len(s) and s[left] == s[right]:
        left -= 1; right += 1
    return s[left+1:right]

for i in range(len(s)):
    expand(i, i)    # odd length
    expand(i, i+1)  # even length
```

## مبحث ۴ — Palindrome Partitioning

```python
# is_pal[i][j] = آیا s[i:j+1] palindrome است
# dp[i] = min cuts برای s[:i]
for i in range(1, n+1):
    for j in range(i):
        if is_pal[j][i-1]:
            dp[i] = min(dp[i], dp[j] + 1)
```

## مبحث ۵ — Max Profit Job Scheduling

```python
# sort by endTime
# dp[i] = max profit با jobs تا i
# برای هر job: یا skip (dp[i-1]) یا take (dp[j] + profit)
# j = آخرین job که end <= start فعلی
```

**O(n²)** ساده یا **O(n log n)** با binary search برای j.

## مبحث ۶ — کد

`src/python/dp_classic2.py` و `src/typescript/dp_classic2.ts`:

- `word_break` — boolean check
- `min_word_break` — min words
- `longest_palindromic_substring` — expand around center
- `palindrome_partitioning_min_cuts` — min cuts
- `max_profit_job_scheduling` — weighted interval scheduling

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| word break exponential | recursion بدون memo | DP table |
| palindrome O(n³) | nested loops | expand around center O(n²) |
| job scheduling overlap | sort by start نه end | sort by endTime |
| min cuts off by one | dp[0]=-1 trick | base case درست |

## بهترین Practices
- [ ] word break: set برای O(1) lookup
- [ ] palindrome: expand around center برای simplicity
- [ ] job scheduling: sort by endTime
- [ ] dp[0]=-1 برای partitioning tricks

## جمع‌بندی

پنج classic DP problem دیگر را پیاده کردید — strings و intervals covered.

**جلسهٔ بعدی:** session-82 — DP: Interval و Bitmask DP

## لینک‌های مرتبط
- session-78 — DP intro
- session-80 — DP classic 1
- session-74 — topological sort (برای scheduling)

# جلسهٔ ۷۸ — Dynamic Programming: Introduction و Memoization

## اهداف یادگیری
- DP چیست و چه زمانی استفاده می‌شود
- overlapping subproblems و optimal substructure
- top-down (memoization) vs bottom-up (tabulation)
- Fibonacci، climbing stairs، house robber
- space optimization

## پیش‌نیازها
- session-59 (recursion)، 60 (divide & conquer)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — DP چیست؟

Dynamic Programming = recursion + **memoization** برای جلوگیری از محاسبهٔ تکراری.

دو شرط لازم:
1. **Optimal substructure**: جواب بهینه از جواب بهینهٔ subproblems ساخته می‌شود
2. **Overlapping subproblems**: یک subproblem چند بار محاسبه می‌شود

## مبحث ۲ — مثال کلاسیک: Fibonacci

```python
# Naive — O(2^n) — subproblems تکراری
fib(n) = fib(n-1) + fib(n-2)

# Memoization — O(n) time, O(n) space
@lru_cache
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)

# Bottom-up — O(n) time, O(1) space
def fib_dp(n):
    a, b = 0, 1
    for _ in range(2, n+1):
        a, b = b, a + b
    return b
```

## مبحث ۳ — Top-Down vs Bottom-Up

| | Top-Down (memoization) | Bottom-Up (tabulation) |
|---|---|---|
| approach | recursion + cache | iterative، table |
| space | O(n) call stack | O(n) یا O(1) optimized |
| dễ برای فهم | بله | نیاز به state definition |
| easy space opt | سخت‌تر | راحت‌تر |

## مبحث ۴ — Classic Problems

### Climbing Stairs
```python
def climbing_stairs(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n+1):
        a, b = b, a + b
    return b
```

### House Robber
```python
def house_robber(nums):
    prev2, prev1 = nums[0], max(nums[0], nums[1])
    for i in range(2, len(nums)):
        prev2, prev1 = prev1, max(prev1, prev2 + nums[i])
    return prev1
```

### Decode Ways
```python
def decode_ways(s):
    if not s or s[0]=='0': return 0
    prev2, prev1 = 1, 1
    for i in range(1, len(s)):
        cur = prev1 if s[i]!='0' else 0
        if 10 <= int(s[i-1:i+1]) <= 26: cur += prev2
        prev2, prev1 = prev1, cur
    return prev1
```

## مبحث ۵ — کد

`src/python/dp_intro.py` و `src/typescript/dp_intro.ts`:

- `fib_memo` / `fib_dp` — Fibonacci با دو روش
- `climbing_stairs` — 1/2 steps
- `house_robber` — non-adjacent max
- `min_cost_climbing_stairs` — min cost
- `decode_ways` — '12' → 'AB' or 'L'

تست‌های یکسان.

## مبحث ۶ — Space Optimization

وقتی فقط دو state قبلی لازم است → O(1) space به‌جای O(n):

```python
# قبل: dp = [0]*n
# بعد: a, b = previous two
```

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| recursion limit | depth زیاد | bottom-up یا sys.setrecursionlimit |
| wrong answer | state definition غلط | subproblem را دقیق تعریف کنید |
| TLE | بدون memoization | @lru_cache یا table |
| space leak | memo برای n بزرگ | bottom-up با space opt |

## بهترین Practices
- [ ] برای n<1000: memoization OK
- [ ] برای n>1000: bottom-up با space optimization
- [ ] state را دقیق تعریف کنید (f(i) یعنی چه؟)
- [ ] base cases را اول چک کنید

## جمع‌بندی

DP را با memoization و bottom-up پیاده کردید — الگوی اصلی برای sessionهای بعدی.

**جلسهٔ بعدی:** session-79 — DP: Knapsack problems

## لینک‌های مرتبط
- session-59 — recursion
- session-60 — divide & conquer
- session-79 — knapsack

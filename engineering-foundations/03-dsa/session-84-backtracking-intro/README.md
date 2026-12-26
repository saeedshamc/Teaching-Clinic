# جلسهٔ ۸۴ — Backtracking Introduction

## اهداف یادگیری
- Backtracking چیست و چه زمانی استفاده می‌شود
- subsets و permutations
- combination sum
- N-Queens problem
- generate parentheses
- pruning و constraint checking

## پیش‌نیازها
- session-60 (recursion)، 83 (greedy)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Backtracking چیست؟

ساخت تدریجی candidate solutions و **backtrack** وقتی constraint نقض می‌شود.

```
backtrack(path):
    if path is solution: record, return
    for each candidate:
        if candidate is valid:
            path.add(candidate)
            backtrack(path)
            path.remove(candidate)  # backtrack
```

## مبحث ۲ — Subsets (Power Set)

```python
def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result
```

**O(2^n)** — برای n=20 → ~1M subsets.

## مبحث ۳ — Permutations

```python
def permutations(nums):
    result = []
    def backtrack(path, used):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if not used[i]:
                used[i] = True
                path.append(nums[i])
                backtrack(path, used)
                path.pop()
                used[i] = False
    backtrack([], [False] * len(nums))
    return result
```

**O(n!)** — برای n=10 → ~3.6M permutations.

## مبحث ۴ — Combination Sum

```python
def combination_sum(candidates, target):
    candidates.sort()
    def backtrack(start, remaining, path):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining: break  # pruning
            path.append(candidates[i])
            backtrack(i, remaining - candidates[i], path)  # i not i+1
            path.pop()
    backtrack(0, target, [])
    return result
```

## مبحث ۵ — N-Queens

```python
def n_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    def backtrack(row, path):
        if row == n:
            result.append(path[:])
            return
        for col in range(n):
            if col in cols or (row+col) in diag1 or (row-col) in diag2:
                continue
            # place queen
            cols.add(col); diag1.add(row+col); diag2.add(row-col)
            path.append(col)
            backtrack(row+1, path)
            path.pop()
            cols.remove(col); diag1.remove(row+col); diag2.remove(row-col)
    backtrack(0, [])
    return result
```

## مبحث ۶ — Generate Parentheses

```python
def generate_parentheses(n):
    def backtrack(path, open, close):
        if len(path) == 2*n:
            result.append(path); return
        if open < n: backtrack(path+'(', open+1, close)
        if close < open: backtrack(path+')', open, close+1)
    backtrack('', 0, 0)
    return result
```

**Catalan number** C(n) ways.

## مبحث ۷ — کد

`src/python/backtracking.py` و `src/typescript/backtracking.ts`:

- `subsets` — power set
- `permutations` — all permutations
- `combination_sum` — sum combinations
- `n_queens` — N-Queens solutions
- `generate_parentheses` — valid parens

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| exponential blowup | بدون pruning | sort + early break |
| duplicate results | state اشتباه | used array یا index tracking |
| infinite recursion | base case فراموش | len(path)==target check |
| memory leak | path[:] copy | mutable path با pop |

## بهترین Practices
- [ ] mutable path با push/pop (نه copy هر بار)
- [ ] pruning با sorted input
- [ ] constraint check قبل از recurse
- [ ] used array برای permutations

## جمع‌بندی

Backtracking را با ۵ classic problems پیاده کردید — template برای سخت‌ترها.

**جلسهٔ بعدی:** session-85 — Backtracking Patterns

## لینک‌های مرتبط
- session-60 — recursion (پایهٔ backtracking)
- session-82 — DP (برای memoization variant)
- session-85 — backtracking patterns

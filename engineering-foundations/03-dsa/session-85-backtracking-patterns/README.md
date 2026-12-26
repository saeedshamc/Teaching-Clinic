# جلسهٔ ۸۵ — Backtracking Patterns: Word Search، Sudoku، Maze

## اهداف یادگیری
- Word search در grid با DFS
- Sudoku solver با constraint checking
- Letter combinations (phone keypad)
- Maze solving
- Patternهای مشترک backtracking

## پیش‌نیازها
- session-84 (backtracking intro)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — Word Search

```python
def word_search(board, word):
    rows, cols = len(board), len(board[0])
    def backtrack(r, c, idx, visited):
        if idx == len(word): return True
        if out of bounds or visited or board[r][c] != word[idx]: return False
        visited.add((r,c))
        for dr,dc in dirs:
            if backtrack(r+dr, c+dc, idx+1, visited): return True
        visited.remove((r,c))  # backtrack
        return False
    for each cell matching word[0]:
        if backtrack(r,c,0,set()): return True
    return False
```

**O(rows × cols × 4^L)** — L = word length.

## مبحث ۲ — Sudoku Solver

```python
def is_valid(r, c, num):
    # check row, col, 3x3 box
    for i in range(9):
        if board[r][i]==num or board[i][c]==num: return False
    br, bc = r//3*3, c//3*3
    for i in range(br,br+3):
        for j in range(bc,bc+3):
            if board[i][j]==num: return False
    return True

def backtrack():
    for r,c in all cells:
        if board[r][c]==0:
            for num in 1..9:
                if is_valid: place, recurse, unplace
            return False
    return True
```

## مبحث ۳ — Letter Combinations

```python
mapping = {'2':'abc','3':'def',...}
def backtrack(idx, path):
    if idx == len(digits): result.append(path); return
    for ch in mapping[digits[idx]]:
        path.append(ch); backtrack(idx+1, path); path.pop()
```

## مبحث ۴ — Maze Solving

```python
def maze_solve(maze, start, end):
    path, visited = [], set()
    def backtrack(r, c):
        if (r,c)==end: return True
        if invalid or wall or visited: return False
        visited.add((r,c)); path.append((r,c))
        for dr,dc in dirs:
            if backtrack(r+dr,c+dc): return True
        path.pop()
        return False
    return path if backtrack(*start) else None
```

## مبحث ۵ — کد

`src/python/backtrack_patterns.py` و `src/typescript/backtrack_patterns.ts`:

- `word_search` — grid word finding
- `solve_sudoku` — Sudoku solver
- `letter_combinations` — phone keypad
- `maze_solve` — path finding
- `rat_in_maze` — classic variant

تست‌های یکسان.

## مبحث ۶ — الگوهای مشترک

| Pattern | State | Constraint |
|---|---|---|
| grid traversal | position + visited | bounds + cell value |
| constraint satisfaction | partial assignment | validity check |
| combination generation | index + path | bounds + sum |
| permutation | used array | uniqueness |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| word search TLE | بدون pruning | character check قبل recurse |
| sudoku slow | is_valid O(n) | bitmask برای row/col/box |
| maze infinite | visited فراموش | visited set mandatory |
| path incomplete | end check قبل push | end را در path بگنجانید |

## بهترین Practices
- [ ] visited set برای grid problems
- [ ] constraint check قبل از place
- [ ] path.pop() بعد از recurse
- [ ] sorted candidates برای pruning

## جمع‌بندی

پنج backtracking pattern را پیاده کردید — template برای hard problems.

**جلسهٔ بعدی:** session-86 — Bit Manipulation

## لینک‌های مرتبط
- session-84 — backtracking intro
- session-82 — DP (برای optimization)
- session-86 — bit manipulation

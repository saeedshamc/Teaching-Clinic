# جلسهٔ ۸۳ — Greedy Algorithms

## اهداف یادگیری
- Greedy چیست و چه زمانی کار می‌کند
- Activity selection problem
- Jump Game (I و II)
- Huffman coding (concept)
- Coin change greedy vs DP
- Meeting rooms

## پیش‌نیازها
- session-78 (DP — برای مقایسه)، 63 (sorting)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Greedy چیست؟

در هر step بهترین local choice را می‌گیریم — بدون lookahead.

**وقتی کار می‌کند**: اگر problem **greedy choice property** و **optimal substructure** داشته باشد.

**وقتی کار نمی‌کند**: coin change با [1,3,4] برای amount=6 — greedy می‌دهد 4+1+1=3 ولی optimal 3+3=2 است.

## مبحث ۲ — Activity Selection

```
1. activities را بر اساس end time sort کنید
2. last_end = -∞
3. برای هر activity (s, e):
   اگر s >= last_end: select کنید، last_end = e
```

**O(n log n)** — sort dominates. **Optimal** برای max non-overlapping.

## مبحث ۳ — Jump Game

```python
def jump_game(nums):
    max_reach = 0
    for i in range(len(nums) - 1):
        if i > max_reach: return False
        max_reach = max(max_reach, i + nums[i])
        if max_reach >= len(nums) - 1: return True
    return False
```

**O(n)** — greedy با farthest reach tracking.

### Jump Game II

```python
jumps = 0; current_end = 0; farthest = 0
for i in range(len(nums) - 1):
    farthest = max(farthest, i + nums[i])
    if i == current_end:
        jumps += 1
        current_end = farthest
```

## مبحث ۴ — Coin Change: Greedy vs DP

**Greedy** (سریع ولی نه همیشه optimal):
```python
coins.sort(reverse=True)
for coin in coins:
    while amount >= coin:
        amount -= coin; count += 1
```

**وقتی fail می‌کند**: coins=[1,3,4], amount=6 → greedy=3, optimal=2.

**DP** (همیشه optimal): session-79.

## مبحث ۵ — Meeting Rooms

```python
events = [(start, +1), (end, -1)]  # sort by time
events.sort()
rooms = max_rooms = 0
for _, delta in events:
    rooms += delta
    max_rooms = max(max_rooms, rooms)
```

## مبحث ۶ — کد

`src/python/greedy.py` و `src/typescript/greedy.ts`:

- `activity_selection` — max non-overlapping
- `jump_game` / `jump_game_ii` — reachability و min jumps
- `coin_change_greedy` — approximation
- `meeting_rooms` — min rooms
- `greedy_knapsack` — ratio-based

تست‌های یکسان.

## مبحث ۷ — Huffman Coding (concept)

```python
# frequency-based: low freq → longer code
# priority queue: merge two lowest freq → new node
# result: prefix-free codes با min total length
```

برای compression (gzip, JPEG).

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| coin change غلط | greedy assumption | DP برای exact |
| jump game off-by-one | i < len-1 نه <= | last index نیازی به jump ندارد |
| activity overlap | sort by start نه end | sort by endTime |
| meeting rooms wrong | end قبل start sort | tie-break: end before start |

## بهترین Practices
- [ ] sort by endTime برای interval problems
- [ ] greedy فقط وقتی proof دارید
- [ ] coin change: DP برای correctness
- [ ] jump game: farthest reach tracking

## جمع‌بندی

Greedy algorithms را پیاده کردید — سریع ولی باید careful باشید.

**جلسهٔ بعدی:** session-84 — Backtracking Introduction

## لینک‌های مرتبط
- session-78 — DP (برای comparison)
- session-79 — knapsack (greedy approximation)
- session-84 — backtracking

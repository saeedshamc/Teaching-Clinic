# جلسهٔ ۹۰ — Advanced Structures و Interview Patterns (پایان فاز ۵)

## اهداف یادگیری
eng-مرور سریع روی ساختارهای advanced
- LRU Cache با O(1)
- min window substring (sliding window)
- longest consecutive sequence (hash set)
- sliding window max (monotonic deque)
- problem-solving patterns برای interviews
- mock interview problem set

## پیش‌نیازها
- همهٔ جلسات DSA I و II

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — LRU Cache

```python
class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = OrderedDict()
    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)
```

**O(1)** get/put — OrderedDict + move_to_end.

## مبحث ۲ — Min Window Substring

Sliding window با two pointers + frequency count:

```python
def min_window(s, t):
    need = Counter(t)
    missing = len(need)
    left = 0; formed = 0; best_len = inf
    for right, char in enumerate(s):
        window_counts[char] += 1
        if window_counts[char] == need.get(char, 0):
            formed += 1
        while formed == missing:
            # update best
            # shrink window from left
            left_char = s[left]
            window_counts[left_char] -= 1
            if window_counts[left_char] < need.get(left_char, 0):
                formed -= 1
            left += 1
    return best_window
```

## مبحث ۳ — Longest Consecutive Sequence

```python
def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for num in nums:
        if num - 1 not in num_set:  # sequence start
            length = 1
            while num + length in num_set:
                length += 1
            best = max(best, length)
    return best
```

**O(n)** — هر element فقط یک‌بار به‌عنوان start چک می‌شود.

## مبحث ۴ — Sliding Window Max

Monotonic deque — elements با decreasing values:

```python
def sliding_window_max(nums, k):
    dq = deque()  # indices
    result = []
    for i, num in enumerate(nums):
        while dq and dq[0] <= i - k: dq.popleft()  # out of window
        while dq and nums[dq[-1]] < num: dq.pop()   # smaller than current
        dq.append(i)
        if i >= k - 1: result.append(nums[dq[0]])
    return result
```

## مبحث ۵ — Problem-Solving Patterns

| Pattern | Examples |
|---|---|
| two pointers | pair sum، container water |
| sliding window | min window، max subarray |
| fast/slow pointers | cycle detection، middle node |
| hash map | frequency، lookup |
| stack | valid parens، monotonic stack |
| heap | top-k، merge k |
| DFS/BFS | trees، graphs |
| DP | knapsack، LIS، edit distance |
| backtracking | permutations، N-Queens |
| greedy | activity selection، jump game |
| bit manipulation | XOR tricks، popcount |

## مبحث ۶ — کد

`src/python/advanced.py` و `src/typescript/advanced.ts`:

- `LRUCache` — O(1) cache
- `min_window` — sliding window substring
- `longest_consecutive` — set-based
- `sliding_window_max` — monotonic deque

تست‌های یکسان.

## مبحث ۷ — Mock Interview Set

| Problem | Difficulty | Pattern |
|---|---|---|
| Two Sum | Easy | hash map |
| Valid Parentheses | Easy | stack |
| Merge Intervals | Medium | sort + sweep |
| LRU Cache | Medium | hash + linked list |
| Top K Frequent | Medium | heap |
| Word Ladder | Hard | BFS |
| Trapping Rain Water | Hard | two pointers |
| Median of Two Sorted | Hard | binary search |
| N-Queens | Hard | backtracking |
| Regular Expression Matching | Hard | DP |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| LRU slow | dict بدون order | OrderedDict یا Map+list |
| min window TLE | O(n²) | sliding window O(n) |
| sliding max wrong | deque نه monotonic | pop smaller elements |
| consecutive O(n²) | nested loop | set + start check |

## بهترین Practices
- [ ] pattern recognition اول
- [ ] edge cases: empty، single، all same
- [ ] complexity analysis قبل از code
- [ ] test-driven: write tests first

## جمع‌بندی

Advanced structures و interview patterns را پوشش دادید — فاز ۵ (DSA II) کامل شد!

**فاز بعدی:** فاز ۶ — API Design & REST (جلسات ۹۱–۱۱۴)

## لینک‌های مرتبط
- همهٔ جلسات ۵۱–۸۹
- session-84 — backtracking
- session-88 — segment trees

# جلسهٔ ۵۴ — Sliding Window

## اهداف یادگیری
- fixed-size window pattern
- variable-size window pattern
- window vs two pointers
- substring problems: longest/shortest satisfying condition

## پیش‌نیازها
- session-53 (two pointers)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — ایدهٔ sliding window

به‌جای بررسی همهٔ subarrays (O(n²))، یک window با اندازهٔ ثابت یا متغیر را در array/string بکشید — **O(n)**.

```
array: [2,1,5,1,3,2]
window size 3:
  [2,1,5] → [1,5,1] → [5,1,3] → [1,3,2]
  sum:    8       7       9       6
```

هر بار: element جدید وارد، element قدیمی خارج — sum را incremental update کنید.

## مبحث ۲ — Fixed window

```python
def max_sum_subarray_fixed(arr, k):
    if k > len(arr): return None
    window_sum = sum(arr[:k])
    best = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i-k]
        best = max(best, window_sum)
    return best
```

## مبحث ۳ — Variable window (Hardتر ولی مهم‌تر)

برای «longest/shortest substring که condition را satisfy کند»:

```python
def length_of_longest_substring(s):
    """بدون تکرار — longest substring without repeating chars."""
    seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1
        seen[ch] = right
        best = max(best, right - left + 1)
    return best
```

الگو:
1. `right` همیشه جلو می‌رود
2. `left` فقط وقتی condition نقض شد جلو می‌رود
3. هر iteration یک element add/remove → O(n)

## مبحث ۴ — مسائل کلاسیک

| مسئله | window type | complexity |
|---|---|---|
| max sum k | fixed | O(n) |
| longest substring unique | variable | O(n) |
| min window substring | variable | O(n) |
| permutation in string | fixed با count | O(n) |
| fruit into baskets | variable | O(n) |
| subarrays with K distinct | variable | O(n) |

## مبحث ۵ — پیاده‌سازی

`src/python/sliding_window.py` و `src/typescript/sliding_window.ts`:

- `max_sum_fixed(arr, k)`
- `longest_unique_substring(s)`
- `min_window_substring(s, t)`
- `count_anagrams(s, p)` — fixed window + frequency
- `longest_with_k_distinct(s, k)`

تست‌های یکسان.

## مبحث ۶ — الگوی template

```python
def variable_window(s, condition):
    left = 0
    state = init()
    best = 0
    for right in range(len(s)):
        add(s[right])           # expand
        while violates(state):  # contract
            remove(s[left])
            left += 1
        best = max(best, right - left + 1)
    return best
```

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| O(n²) به‌جای O(n) | window reset اشتباه | left را فقط وقتی لازم جلو ببر |
| frequency count غلط | remove قبل add | ترتیب expand→contract |
| edge case empty | index error | k>len یا s خالی چک |
| duplicates در count | map update | count را دقیق نگه دارید |

## بهترین Practices
- [ ] state window را با hash map یا count array نگه دارید
- [ ] incremental update — sum/count را از اول حساب نکنید
- [ ] complexity را O(n) بنویسید

## جمع‌بندی

Fixed و variable sliding window را با ۵ مسئله پیاده کردید — یکی از پربازده‌ترین الگوها برای string problems.

**جلسهٔ بعدی:** session-55 — Hashing Techniques

## لینک‌های مرتبط
- session-53 — two pointers
- session-54 در DSA II — sliding window پیشرفته‌تر

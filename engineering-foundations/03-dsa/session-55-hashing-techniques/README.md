# جلسهٔ ۵۵ — Hashing Techniques

## اهداف یادگیری
- hash map/dict به‌عنوان building block
- frequency counting
- prefix sums برای range queries
- set برای membership
- collision handling (conceptual)

## پیش‌نیازها
- session-52، 53، 54

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — Hash table

```
key → hash function → index → bucket → value
```

- average O(1) lookup/insert/delete
- worst O(n) اگر همه collision (نادر)
- Python `dict`/`set`، JS `Map`/`Set` — همه hash-based

## مبحث ۲ — الگوهای رایج

### Frequency counting

```python
def top_k_frequent(nums, k):
    freq = {}
    for x in nums: freq[x] = freq.get(x, 0) + 1
    return sorted(freq, key=freq.get, reverse=True)[:k]
```

### Prefix sums

```python
def range_sum(arr):
    """prefix[i] = sum(arr[:i]) — range sum O(1)."""
    prefix = [0]
    for x in arr: prefix.append(prefix[-1] + x)
    # sum(arr[l:r]) = prefix[r] - prefix[l]
    return prefix
```

### Set membership

```python
def has_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen: return True
        seen.add(x)
    return False
```

## مبحث ۳ — Two sum با hash map

```python
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen: return [seen[need], i]
        seen[x] = i
    return None
```

O(n) time، O(n) space — در برابر O(n log n) sort+two pointers.

## مبحث ۴ — Group anagrams / Subarray sums

```python
def group_anagrams(strs):
    groups = {}
    for s in strs:
        key = ''.join(sorted(s))
        groups.setdefault(key, []).append(s)
    return list(groups.values())
```

## مبحث ۵ — پیاده‌سازی

`src/python/hashing.py` و `src/typescript/hashing.ts`:

- `two_sum_hash`
- `group_anagrams`
- `top_k_frequent`
- `subarray_sum(nums, k)` — prefix + hash
- `longest_consecutive(nums)`
- `first_unique_char(s)`

تست‌های یکسان.

## مبحث ۶ — collision handling (conceptual)

- **chaining** — bucket linked list (Python dict)
- **open addressing** — probe sequence (جاوا HashMap)
- **load factor** — resize وقتی پر شد
- **hash function** — باید uniform باشد؛ bad hash → clustering

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| O(n²) به‌جای O(n) | nested loop برای lookup | hash map |
| space leak | hash map بزرگ | در صورت نیاز two pointers |
| mutable key | list/dict به‌عنوان key | فقط immutable keys |
| prefix sum bug | index off-by-one | prefix[0]=0 convention |
| anagram key collision | sort cost | tuple(sorted) یا count tuple |

## بهترین Practices
- [ ] hash map برای O(1) lookup
- [ ] prefix sums برای range queries مکرر
- [ ] set برای membership/uniqueness
- [ ] space complexity را ذکر کنید — O(n) معمول است

## جمع‌بندی

Hashing techniques را با ۶ مسئله پیاده کردید — ساده‌ترین و پرکاربردترین ابزار DSA.

**جلسهٔ بعدی:** session-56 — Linked Lists

## لینک‌های مرتبط
- session-54 — sliding window (از hash برای state استفاده می‌کند)
- session-70 — tries (hash alternative برای strings)

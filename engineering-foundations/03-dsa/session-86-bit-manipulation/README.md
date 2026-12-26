# جلسهٔ ۸۶ — Bit Manipulation

## اهداف یادگیری
- bitwise operators و applications
- count set bits (Brian Kernighan)
- XOR tricks برای duplicate/missing
- is_power_of_two
- reverse bits
- maximum XOR pair
- count total bits 0..n

## پیش‌نیازها
- هیچی خاص — standalone

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Bitwise Operators

| Operator | Meaning | Example |
|---|---|---|
| `&` | AND | `5 & 3 = 1` (101 & 011 = 001) |
| `\|` | OR | `5 \| 3 = 7` |
| `^` | XOR | `5 ^ 3 = 6` |
| `~` | NOT | `~5 = -6` |
| `<<` | left shift | `1 << 3 = 8` |
| `>>` | right shift | `8 >> 2 = 2` |

## مبحث ۲ — Key Tricks

### Count Set Bits
```python
def count_set_bits(n):
    count = 0
    while n:
        n &= n - 1  # clear lowest set bit
        count += 1
    return count
```

### Is Power of Two
```python
def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0
```

### Single Number (XOR)
```python
def single_number(nums):
    result = 0
    for num in nums:
        result ^= num  # duplicates cancel out
    return result
```

### Single Number II (appears 3 times)
```python
def single_number_ii(nums):
    ones = twos = 0
    for num in nums:
        twos |= ones & num
        ones ^= num
        threes = ones & twos
        ones &= ~threes
        twos &= ~threes
    return ones
```

## مبحث ۳ — Missing Number

```python
def missing_number(nums):
    xor_all = 0
    for i in range(len(nums) + 1):
        xor_all ^= i
    for num in nums:
        xor_all ^= num
    return xor_all
```

## مبحث ۴ — Maximum XOR Pair

Bit-by-bit greedy از MSB:
```python
def maximum_xor(nums):
    max_xor = 0
    mask = 0
    for bit in range(31, -1, -1):
        mask |= (1 << bit)
        prefixes = {num & mask for num in nums}
        candidate = max_xor | (1 << bit)
        for p in prefixes:
            if (p ^ candidate) in prefixes:
                max_xor = candidate
                break
    return max_xor
```

## مبحث ۵ — Count Total Bits 0..n

```python
def count_bits(n):
    if n == 0: return 0
    p = largest power of 2 <= n
    # numbers 0..p-1: p/2 set bits per position × log2(p) positions
    lower = (p // 2) * (p.bit_length() - 1)
    # numbers p..n: p ones in MSB + count_bits(n-p)
    return lower + p + count_bits(n - p)
```

## مبحث ۶ — کد

`src/python/bitmanip.py` و `src/typescript/bitmanip.ts`:

- `count_set_bits` — Brian Kernighan
- `is_power_of_two` — bit trick
- `single_number` / `single_number_ii` — XOR tricks
- `reverse_bits` — bit reversal
- `missing_number` — XOR
- `maximum_xor` — greedy bit
- `count_bits` — total set bits

تست‌های یکسان.

## مبحث ۷ — LeetCode Problems

| Problem | Technique |
|---|---|
| Single Number | XOR |
| Number of 1 Bits | Kernighan |
| Power of Two | n & (n-1) |
| Missing Number | XOR |
| Reverse Bits | bit manipulation |
| Maximum XOR | trie یا bit greedy |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| negative numbers | two's complement | unsigned یا >>> در JS |
| infinite loop | n&=n-1 روی 0 | while n check |
| XOR wrong | duplicate count اشتباه | verify count parity |
| shift overflow | bits>32 | mask یا BigInt |

## بهترین Practices
- [ ] XOR برای duplicate/missing
- [ ] Kernighan برای popcount
- [ ] bit tricks برای power of 2
- [ ] mask برای fixed-width operations

## جمع‌بندی

Bit manipulation را پیاده کردید — برای interviews و low-level optimization.

**جلسهٔ بعدی:** session-87 — Intervals Problems

## لینک‌های مرتبط
- session-55 — hashing (مقایسه با bit tricks)
- session-83 — greedy (برای interval problems)
- session-87 — intervals

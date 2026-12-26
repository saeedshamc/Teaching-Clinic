# جلسهٔ ۵۲ — Arrays و Strings Basics

## اهداف یادگیری
- array vs list در Python/TS — تفاوت memory model
- in-place techniques: two pointers، index manipulation
- string ops: immutable strings، builder pattern
- slicing، splicing، complexity هر operation

## پیش‌نیازها
- session-51 (complexity)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Array در Python vs JS

| | Python `list` | JS `Array` |
|---|---|---|
| نوع | dynamic array | dynamic array |
| append | O(1) amortized | O(1) amortized |
| index | O(1) | O(1) |
| insert وسط | O(n) | O(n) |
| delete وسط | O(n) | O(n) |
| memory | pointer array | contiguous یا dictionary-mode |

Python list در واقع array of pointers — `list[i]` O(1) ولی عناصر می‌توانند هر type باشند.
JS Array هم dynamic — V8 آن را packed/holey/dictionary modes مدیریت می‌کند.

## مبحث ۲ — String ops

Strings **immutable** هستند در هر دو زبان:

```python
s = "hello"
s[0] = 'H'   # ❌ TypeError
s = 'H' + s[1:]  # ✅ جدید
```

برای concat زیاد → **builder**:
- Python: `''.join(list)` یا `io.StringIO`
- JS: array + `.join('')`

## مبحث ۳ — In-place techniques

```python
def reverse_in_place(arr):
    """O(n) time, O(1) space — two pointers."""
    l, r = 0, len(arr)-1
    while l < r:
        arr[l], arr[r] = arr[r], arr[l]
        l += 1; r -= 1
```

## مبحث ۴ — الگوهای رایج

| کار | روش | complexity |
|---|---|---|
| reverse | two pointers | O(n), O(1) |
| rotate | three reversals یا slicing | O(n) |
| dedupe sorted | fast/slow pointer | O(n), O(1) |
| move zeros | partition | O(n), O(1) |
| max subarray | Kadane | O(n), O(1) |

## مبحث ۵ — پیاده‌سازی

`src/python/array_utils.py` و `src/typescript/array_utils.ts` — مجموعه‌ای از توابع:

- `reverse_in_place(arr)`
- `rotate(arr, k)`
- `dedupe_sorted(arr)`
- `move_zeros(arr)`
- `max_subarray(arr)` (Kadane)
- `two_sum_sorted(arr, target)`
- `is_palindrome(s)`

تست‌های یکسان در `test_array_utils.py` و `array_utils.test.ts`.

## مبحث ۶ — String builder

```python
def repeat_concat(n):
    # بد: s = '' ; for i in range(n): s += str(i)   # O(n²)
    # خوب:
    parts = []
    for i in range(n): parts.append(str(i))
    return ''.join(parts)   # O(n)
```

## کد
- هر دو پیاده‌سازی + تست‌های یکسان
- `src/bench_concat.py` — مقایسهٔ `+=` در برابر join

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| O(n²) concat | `s += x` در loop | join/builder |
| index out of bounds | off-by-one | `< len` نه `<=` |
| aliasing bug | دو list به یک object | `arr.copy()` یا slice |
| immutable string assign | `s[i] = c` | rebuild یا list |
| space leak | copy غیرضروری | in-place |

## بهترین Practices
- [ ] in-place وقتی space مهم است
- [ ] two pointers برای array manipulation
- [ ] join برای string building
- [ ] complexity هر function را بنویسید

## جمع‌بندی

Array/string manipulation با in-place techniques را پوشش دادید — پایهٔ بیشتر DSA.

**جلسهٔ بعدی:** session-53 — Two Pointers

## لینک‌های مرتبط
- session-51 — complexity
- session-52 در DSA II (جلسهٔ ۷۲) — arrays پیشرفته‌تر

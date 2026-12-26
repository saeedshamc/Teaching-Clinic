# جلسهٔ ۵۳ — Two Pointers

## اهداف یادگیری
- الگوی two pointers برای array sorted
- opposite-direction pointers (pair sum، palindrome)
- same-direction pointers (dedupe، remove element)
- fast/slow pointers برای linked list (پیش‌نمایش)

## پیش‌نیازها
- session-52 (array basics)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — چه زمانی two pointers؟

وقتی array **sorted** است یا می‌توان آن را sorted کرد و دنبال pair/triplet یا partition هستید — به‌جای hash map (O(n) space) از دو pointer استفاده کنید → **O(1) space**.

## مبحث ۲ — الگوهای اصلی

### Opposite-direction (به همدیگر)

```python
def two_sum_sorted(arr, target):
    l, r = 0, len(arr)-1
    while l < r:
        s = arr[l] + arr[r]
        if s == target: return [l, r]
        if s < target: l += 1   # sum کم است → left جلو
        else: r -= 1            # sum زیاد است → right عقب
```

چرا کار می‌کند: sorted بودن یعنی اگر sum کم است، افزایش `l` به sum بزرگ‌تر می‌رسد — space کوچک‌تر رد می‌شود.

### Same-direction (fast/slow)

```python
def dedupe_sorted(arr):
    if not arr: return []
    slow = 0
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow]:
            slow += 1
            arr[slow] = arr[fast]
    return arr[:slow+1]
```

`fast` می‌گردد، `slow` فقط وقتی مقدار جدیدی پیدا شد جلو می‌رود → in-place dedupe.

## مبحث ۳ — مسائل کلاسیک

| مسئله | الگو | complexity |
|---|---|---|
| pair sum sorted | opposite | O(n), O(1) |
| 3sum | sort + two pointers per i | O(n²), O(1) |
| container water | opposite, max area | O(n) |
| palindrome check | opposite | O(n) |
| remove duplicates | fast/slow | O(n), O(1) |
| cycle detection (list) | fast/slow | O(n), O(1) |

## مبحث ۴ — پیاده‌سازی

`src/python/two_pointers.py` و `src/typescript/two_pointers.ts`:

- `two_sum_sorted`
- `three_sum` (همهٔ tripletهای unique)
- `container_water`
- `is_palindrome_two_ptr`
- `remove_duplicates`
- `sort_colors` (Dutch flag — three pointers)

تست‌های یکسان در هر دو زبان.

## مبحث ۵ —(container water) مثال

```python
def container_water(height):
    l, r, best = 0, len(height)-1, 0
    while l < r:
        area = min(height[l], height[r]) * (r - l)
        best = max(best, area)
        if height[l] < height[r]: l += 1   # سمت کوچک‌تر را جمع کن
        else: r -= 1
    return best
```

## کد
- هر دو پیاده‌سازی + تست‌های یکسان + چند مسئلهٔ حل‌شده

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| two pointers روی unsorted | assumption غلط | اول sort کنید |
| duplicate در 3sum | i/j/k loops | set برای unique یا skip |
| off-by-one در palindrome | index وسط | `l < r` نه `l <= r` |
| space leak | copy array | in-place با fast/slow |

## بهترین Practices
- [ ] sorted بودن را verify کنید
- [ ] space complexity را ذکر کنید (O(1) مزیت اصلی است)
- [ ] edge cases: empty، single element، duplicates

## جمع‌بندی

Two pointers را با ۶ مسئلهٔ کلاسیک پیاده کردید — یکی از مهم‌ترین الگوهای DSA.

**جلسهٔ بعدی:** session-54 — Sliding Window

## لینک‌های مرتبط
- session-52 — array basics
- session-54 — sliding window (الگوی مشابه برای substrings)

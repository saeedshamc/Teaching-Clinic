# جلسهٔ ۸۷ — Intervals Problems

## اهداف یادگیری
- merge intervals
- insert interval
- min meeting rooms (heap و sweep line)
- non-overlapping intervals (min removals)
- interval intersection
- can attend meetings

## پیش‌نیازها
- session-83 (greedy — sort by end)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Merge Intervals

```python
def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:  # overlap یا touch
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

**O(n log n)** — sort.

## مبحث ۲ — Min Meeting Rooms

**Heap approach**: sort by start، برای هر meeting اگر earliest end ≤ start → room آزاد.

```python
def min_meeting_rooms(intervals):
    intervals.sort(key=lambda x: x[0])
    heap = []  # min-heap of end times
    rooms = 0
    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heappop(heap)  # room freed
        else:
            rooms += 1
        heapq.heappush(heap, end)
    return rooms
```

**O(n log n)**.

## مبحث ۳ — Non-Overlapping (Min Removals)

Sort by **end time** → greedy select:

```python
def non_overlapping_intervals(intervals):
    intervals.sort(key=lambda x: x[1])
    count = 0
    last_end = -inf
    for start, end in intervals:
        if start >= last_end:
            last_end = end
        else:
            count += 1
    return count
```

## مبحث ۴ — Interval Intersection

Two pointers روی دو sorted lists:

```python
def interval_intersection(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        start = max(a[i][0], b[j][0])
        end = min(a[i][1], b[j][1])
        if start <= end:
            result.append([start, end])
        if a[i][1] < b[j][1]: i += 1
        else: j += 1
    return result
```

## مبحث ۵ — کد

`src/python/intervals.py` و `src/typescript/intervals.ts`:

- `merge_intervals` — merge overlapping
- `insert_interval` — insert + merge
- `erase_overlap_intervals` — remove covered
- `min_meeting_rooms` — heap approach
- `non_overlapping_intervals` — min removals
- `interval_intersection` — two pointers
- `can_attend_meetings` — boolean check

تست‌های یکسان.

## مبحث ۶ — الگوها

| Problem | Technique |
|---|---|
| merge | sort by start + sweep |
| min rooms | sort by start + min-heap |
| min removals | sort by end + greedy |
| intersection | two pointers |
| can attend | sort + adjacent check |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| merge incomplete | sort by end نه start | sort by start |
| rooms overcounted | end time tracking غلط | min-heap برای earliest end |
| removals wrong | sort by start | sort by end برای greedy |
| intersection miss | pointer advance اشتباه | advance smaller end |

## بهترین Practices
- [ ] sort by start برای merge، by end برای removals
- [ ] min-heap برای meeting rooms
- [ ] two pointers برای intersection
- [ ] edge case: empty intervals

## جمع‌بندی

Interval problems را پیاده کردید — sort strategy کلید است.

**جلسهٔ بعدی:** session-88 — Segment Trees

## لینک‌های مرتبط
- session-83 — greedy (sort by end)
- session-63 — sorting
- session-88 — segment trees

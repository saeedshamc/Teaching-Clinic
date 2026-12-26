# جلسهٔ ۵۶ — Linked Lists

## اهداف یادگیری
- singly vs doubly linked list
- pointer manipulation: reversal، slow/fast، merge
- cycle detection (Floyd's)
- dummy node technique
- Python/TS implementation بدون pointer کلاس‌های داخلی

## پیش‌نیازها
- session-51 (complexity)، 53 (two pointers — fast/slow preview)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — ساختار

```
Singly:  [1|→] → [2|→] → [3|→] → null
Doubly:  [1|⇄] ⇄ [2|⇄] ⇄ [3|⇄]
```

هر node: `data` + `next` (singly) یا `prev`+`next` (doubly).

مزایا: insert/delete O(1) اگر pointer را داشته باشید. عیب: access O(n) — باید traverse.

## مبحث ۲ — پیاده‌سازی

در Python/TS ما `ListNode` class می‌سازیم:

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val; self.next = next
```

و helper برای ساخت/چاپ:

```python
def to_list(head): 
    out=[]
    while head: out.append(head.val); head=head.next
    return out
```

## مبحث ۳ — الگوهای کلیدی

### Reversal (iterative)

```python
def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev
```

### Floyd's cycle detection

```python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False
```

اگر cycle باشد fast و slow بالاخره به هم می‌رسند.

### Merge two sorted

```python
def merge_two_lists(l1, l2):
    dummy = ListNode(0)
    cur = dummy
    while l1 and l2:
        if l1.val <= l2.val: cur.next = l1; l1 = l1.next
        else: cur.next = l2; l2 = l2.next
        cur = cur.next
    cur.next = l1 or l2
    return dummy.next
```

### Middle of list

```python
def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
```

## مبحث ۴ — dummy node

`dummy = ListNode(0)` قبل از head واقعی — کار را آسان می‌کند چون head ممکن است عوض شود (مثل merge یا remove).

## مبحث ۵ — پیاده‌سازی

`src/python/linked_list.py` و `src/typescript/linked_list.ts`:

- `reverse`
- `has_cycle` / `detect_cycle` (return node)
- `merge_two_sorted`
- `middle_node`
- `remove_nth_from_end`
- `add_two_numbers` (numbers as linked lists)
- `reorder_list` (L0→Ln→L1→Ln-1...)

تست‌های یکسان.

## مبحث ۶ — complexity

| عمل | time | space |
|---|---|---|
| access i | O(n) | O(1) |
| insert/delete (pointer available) | O(1) | O(1) |
| search | O(n) | O(1) |
| reversal | O(n) | O(1) |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| infinite loop در cycle check | `fast.next` بدون check | `while fast and fast.next` |
| head گم می‌شود | reassign بدون dummy | dummy node یا return new head |
| memory leak | pointer cycle | GC در Python/JS خودکار است ولی beware |
| off-by-one در middle | fast condition | `fast.next` نه `fast` |

## بهترین Practices
- [ ] dummy node برای head-changing ops
- [ ] fast/slow برای middle/cycle
- [ ] pointer diagram بکشید قبل از code

## جمع‌بندی

Linked list core operations را پیاده کردید — پایهٔ برای stacks/queues و structures پیچیده‌تر.

**جلسهٔ بعدی:** session-57 — Stacks

## لینک‌های مرتبط
- session-53 — fast/slow pointers
- session-57 — stack (روی linked list پیاده می‌شود)

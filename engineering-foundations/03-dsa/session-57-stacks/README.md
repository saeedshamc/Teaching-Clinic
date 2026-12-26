# جلسهٔ ۵۷ — Stacks

## اهداف یادگیری
- stack ADT: push/pop/peek — LIFO
- پیاده‌سازی با array و linked list
- monotonic stack pattern
- applications: balanced parens، daily temperatures، next greater element

## پیش‌نیازها
- session-56 (linked lists — برای پیاده‌سازی)

## مدت پیشنهادی: ۶۵ دقیقه

## مبحث ۱ — Stack ADT

```
push → [top] ← pop
       [..]
       [bottom]
```

- push/pop/peek: O(1)
- access وسط: O(n)
- پیاده‌سازی ساده: Python `list` با `append`/`pop`، JS `Array` با `push`/`pop`

## مبحث ۲ — basic operations

```python
class Stack:
    def __init__(self): self.items=[]
    def push(self,x): self.items.append(x)
    def pop(self): return self.items.pop() if self.items else None
    def peek(self): return self.items[-1] if self.items else None
    def is_empty(self): return not self.items
    def size(self): return len(self.items)
```

## مبحث ۳ — Monotonic Stack (الگوی کلیدی)

Stack که عناصرش **monotonic** (افزایشی یا کاهشی) باقی می‌ماند:

```python
def next_greater(nums):
    """برای هر element، اولین element بزرگ‌تر بعدی."""
    result=[-1]*len(nums)
    stack=[]  # indices با مقادیر decreasing
    for i,x in enumerate(nums):
        while stack and nums[stack[-1]]<x:
            result[stack.pop()]=x
        stack.append(i)
    return result
```

چرا کار می‌کند: وقتی `x` می‌آید، همهٔ elementهای stack که از آن کوچک‌ترند دیگر «next greater»شان پیدا شده — pop و ثبت.

هر element دقیقاً یک‌بار push و pop می‌شود → **O(n)**.

## مبحث ۴ — مسائل کلاسیک

| مسئله | monotonic? | complexity |
|---|---|---|
| next greater element | decreasing stack | O(n) |
| daily temperatures | decreasing stack | O(n) |
| largest rectangle in histogram | increasing stack | O(n) |
| balanced parens | plain stack | O(n) |
| evaluate RPN | plain stack | O(n) |
| min stack (min O(1)) | two stacks | O(1) |

## مبحث ۵ — Min Stack

```python
class MinStack:
    def __init__(self):
        self.stack=[]; self.min_stack=[]
    def push(self,x):
        self.stack.append(x)
        self.min_stack.append(min(x, self.min_stack[-1] if self.min_stack else x))
    def pop(self): self.stack.pop(); self.min_stack.pop()
    def top(self): return self.stack[-1]
    def getMin(self): return self.min_stack[-1]
```

## مبحث ۶ — پیاده‌سازی

`src/python/stacks.py` و `src/typescript/stacks.ts`:

- `Stack` class
- `next_greater_element`
- `daily_temperatures`
- `is_valid_parens`
- `eval_rpn`
- `largest_rectangle` (histogram)
- `MinStack`

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| O(n²) در next greater | nested loop | monotonic stack |
| stack empty pop | index error | check before pop |
| monotonic direction غلط | increasing به‌جای decreasing | جهت را با مسئله match کنید |
| min stack sync | pop فقط یک stack | همیشه هر دو را pop کنید |

## بهترین Practices
- [ ] monotonic stack را برای «next/previous greater/smaller» به‌خاطر بسپارید
- [ ] stack برای LIFO problems
- [ ] O(1) auxiliary structures (min stack)

## جمع‌بندی

Stack و monotonic stack pattern را پیاده کردید — برای «next greater» و histogram problems بسیار مهم است.

**جلسهٔ بعدی:** session-58 — Queues و Deques

## لینک‌های مرتبط
- session-56 — linked list برای custom stack
- session-58 — queue (برعکس stack)

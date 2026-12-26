# جلسهٔ ۶۸ — Balanced Trees: AVL و Red-Black (Overview)

## اهداف یادگیری
- چرا BST نامتعادل مشکل است (sorted input → linked list)
- balance factor و AVL rotations
- red-black properties (conceptual)
- — و چرا در عمل از library استفاده می‌کنیم

## پیش‌نیازها
- session-67 (BST operations)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — مشکل BST نامتعادل

```
sorted input [1,2,3,4,5] → BST becomes:
    1
     \
      2
       \
        3
         \
          4
           \
            5     → height = n → O(n) operations
```

## مبحث ۲ — AVL Trees

**Balance factor** = height(left) - height(right) — باید در {-1, 0, 1} باشد.

### Rotations

```
Left rotation (RR case):
    y              x
   / \            / \
  x   T3   →    T1  y
 / \                / \
T1  T2             T2  T3
```

```
Right rotation (LL case):
  x                   y
 / \                 / \
T1  y      →       x   T3
   / \             / \
  T2  T3          T1  T2
```

### AVL insert/delete

بعد از insert/delete، balance factor را از leaf به root propagate کنید و در صورت نیاز rotate کنید → **O(log n) تضمینی**.

پیچیدگی: هر node نیازمند height/balance ذخیره دارد.

## مبحث ۳ — Red-Black Trees (conceptual)

قوانین:
1. هر node قرمز یا سیاه
2. root سیاه
3. leaf (null) سیاه
4. قرمز → children سیاه (no two red in a row)
5. هر path از node به leaf همان تعداد black nodes (black-height)

نتیجه: height ≤ 2·log(n+1) → O(log n) تضمینی.

پیاده‌سازی: complex — rotations + recoloring. **در عمل از `std::map`/`TreeMap`/`sortedcontainers` استفاده کنید.**

## مبحث ۴ — مقایسه

| | AVL | Red-Black | Treap | B-tree |
|---|---|---|---|---|
| balance | سخت‌گیرانه | شل‌تر | random priorities | multi-way |
| height bound | ~1.44 log n | ~2 log n | expected O(log n) | O(log n) |
| insert/delete | rotations | rotations+recolor | rotations | split/merge |
| lookup | سریع‌تر (کم height) | کندتر | متوسط | عالی برای disk |
| use case | lookup-heavy | write-heavy | teaching | databases |

## مبحث ۵ — پیاده‌سازی

`src/python/avl.py` — AVL tree **کامل** با insert/delete/search + rotations.
`src/typescript/avl.ts` — همان در TS.
`src/red_black_notes.md` — قوانین red-black و چرا library استفاده می‌کنیم.

این AVL را تست می‌کنیم: sorted input insert → height باید O(log n) بماند.

## مبحث ۶ — Treap (simpler alternative)

Treap = BST + heap با random priorities — balance را به‌صورت expected می‌دهد بدون rotations پیچیده. برای teaching خوب است.

## کد
- AVL کامل در هر دو زبان + تست‌های یکسان
- red-black notes

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| BST skewed | sorted input | AVL/red-black/treap |
| AVL bug در delete | double rotation | تست با تصادفی + verify balance |
| red-black complex | recoloring | از library استفاده کنید |
| height محاسبه غلط | balance factor bug | height را cached نگه دارید |

## بهترین Practices
- [ ] در production: `std::map`، `TreeMap`، `sortedcontainers`، `blist`
- [ ] AVL برای lookup-heavy
- [ ] Treap برای teaching/simplicity
- [ ] همیشه balance را verify کنید

## جمع‌بندی

AVL را کامل پیاده کردید و red-black را conceptually پوشش دادید — در عمل libraryها بهترین انتخاب‌اند.

**جلسهٔ بعدی:** session-69 — Heaps و Priority Queues (پایان فاز ۴)

## لینک‌های مرتبط
- session-67 — BST operations
- session-69 — heaps

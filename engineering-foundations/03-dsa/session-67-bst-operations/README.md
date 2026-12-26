# جلسهٔ ۶۷ — BST Operations

## اهداف یادگیری
- BST insert/search/delete
- successor و predecessor
- BST properties حفظ در delete
- BST به‌عنوان sorted structure
- k-th smallest/largest

## پیش‌نیازها
- session-66 (trees traversal)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — BST Search

```python
def search(root, x):
    while root:
        if x == root.val: return root
        root = root.left if x < root.val else root.right
    return None
```

- O(h) — h = height؛ balanced → O(log n)، skewed → O(n)

## مبحث ۲ — BST Insert

```python
def insert(root, x):
    if not root: return TreeNode(x)
    if x < root.val: root.left = insert(root.left, x)
    else: root.right = insert(root.right, x)
    return root
```

همیشه leaf می‌رسد — BST property حفظ می‌شود.

## مبحث ۳ — BST Delete (سخت‌ترین بخش)

سه حالت:
1. **leaf** →  حذف
2. **یک child** → child را جایگزین کنید
3. **دو child** → successor (کوچک‌ترین در right subtree) را پیدا کنید، value را کپی کنید، successor را delete کنید

```python
def delete(root, x):
    if not root: return None
    if x < root.val: root.left = delete(root.left, x)
    elif x > root.val: root.right = delete(root.right, x)
    else:
        # found
        if not root.left: return root.right
        if not root.right: return root.left
        # two children — find successor
        succ = root.right
        while succ.left: succ = succ.left
        root.val = succ.val
        root.right = delete(root.right, succ.val)
    return root
```

## مبحث ۴ — Successor و Predecessor

```python
def successor(root, x):
    succ = None
    while root:
        if x < root.val: succ = root; root = root.left
        elif x > root.val: root = root.right
        else:
            # found — successor در right subtree یا ancestor
            if root.right:
                root = root.right
                while root.left: root = root.left
                return root
            return succ
    return None
```

- اگر node right child دارد → leftmost در right subtree
- اگر نه → نزدیک‌ترین ancestor که node در left subtree‌اش است

## مبحث ۵ — BST به‌عنوان sorted structure

- `inorder` traversal → sorted array
- insert/delete/search → O(h)
- successor/predecessor → O(h)
- k-th smallest → inorder traversal تا k-ام → O(k) یا O(h + k)

## مبحث ۶ — پیاده‌سازی

`src/python/bst.py` و `src/typescript/bst.ts`:

- `insert`, `search`, `delete`
- `successor`, `predecessor`
- `kth_smallest`, `kth_largest`
- `is_valid_bst` (verify after operations)
- `range_sum` (sum nodes in [low, high])

تست‌های یکسان.

## مبحث ۷ — BST vs sorted array

| | BST | sorted array |
|---|---|---|
| insert | O(h) | O(n) (shift) |
| delete | O(h) | O(n) |
| search | O(h) | O(log n) |
| kth element | O(h+k) | O(1) |
| space | O(n) pointers | O(n) contiguous |

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| BST نامتعادل | sorted input | balanced tree (جلسهٔ ۶۸) یا randomize |
| delete دو child buggy | successor اشتباه | carefully trace |
| duplicate handling | policy نامشخص | < برود چپ، > برود راست، = را تعیین کنید |
| recursion depth | skewed tree | iterative یا balanced |

## بهترین Practices
- [ ] BST برای dynamic sorted data
- [ ] successor/predecessor برای range queries
- [ ] برای sorted input → balanced tree (AVL/red-black)
- [ ] delete را با successor (نه predecessor) برای simplicity

## جمع‌بندی

BST operations را پیاده کردید — insert/search/delete/successor — پایهٔ برای balanced trees.

**جلسهٔ بعدی:** session-68 — Balanced Trees (AVL، Red-Black)

## لینک‌های مرتبط
- session-66 — trees traversal
- session-68 — balanced trees

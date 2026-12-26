# جلسهٔ ۶۶ — Trees: Traversal و Binary Search Trees

## اهداف یادگیری
- tree terminology: root، leaf، height، depth
- DFS traversals: preorder، inorder، postorder
- BFS level-order
- BST property و validation
- construct tree from traversals

## پیش‌نیازها
- session-59 (recursion — برای traversal)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Tree terminology

```
        4          root
       / \
      2   6        depth 1
     / \   \
    1   3   7      leaves
```

- **height** = طول بلندترین path از root به leaf
- **depth** = فاصله از root
- **BST property**: left < node < right (برای همهٔ nodes)

## مبحث ۲ — DFS Traversals

```python
def preorder(root):   # root, left, right
    if not root: return []
    return [root.val] + preorder(root.left) + preorder(root.right)

def inorder(root):    # left, root, right — sorted برای BST!
    if not root: return []
    return inorder(root.left) + [root.val] + inorder(root.right)

def postorder(root):  # left, right, root
    if not root: return []
    return postorder(root.left) + postorder(root.right) + [root.val]
```

نکته: `inorder` روی BST sorted array می‌دهد — کلید برای BST operations.

## مبحث ۳ — BFS Level-order

```python
def level_order(root):
    if not root: return []
    result=[];queue=[root]
    while queue:
        level=[]
        for _ in range(len(queue)):
            node=queue.pop(0);level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result
```

## مبحث ۴ — BST Validation

```python
def is_valid_bst(root, lo=float('-inf'), hi=float('inf')):
    if not root: return True
    if not (lo < root.val < hi): return False
    return (is_valid_bst(root.left, lo, root.val) and
            is_valid_bst(root.right, root.val, hi))
```

نکته: فقط `left.val < root.val < right.val` چک کردن کافی نیست — باید range را propagate کنید.

## مبحث ۵ — Construct from traversals

```python
def build_tree(preorder, inorder):
    if not preorder: return None
    root_val = preorder[0]
    root = TreeNode(root_val)
    idx = inorder.index(root_val)
    root.left = build_tree(preorder[1:1+idx], inorder[:idx])
    root.right = build_tree(preorder[1+idx+1:], inorder[idx+1:])
    return root
```

preorder → root را می‌دهد، inorder → left/right split می‌کند.

## مبحث ۶ — پیاده‌سازی

`src/python/trees.py` و `src/typescript/trees.ts`:

- `TreeNode` class
- `preorder`, `inorder`, `postorder`
- `level_order`
- `is_valid_bst`
- `build_tree` (preorder+inorder)
- `max_depth`, `diameter`
- `lowest_common_ancestor`

تست‌های یکسان.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| BST validation ناقص | فقط parent check | range propagate |
| inorder روی non-BST | assumption | فقط برای BST sorted است |
| build_tree index bug | preorder slice | carefully track indices |
| queue BFS با list | O(n) popleft | deque استفاده کنید |
| recursion depth | skewed tree | iterative یا balanced tree |

## بهترین Practices
- [ ] inorder برای BST sorted output
- [ ] range-based validation برای BST
- [ ] deque برای BFS
- [ ] recursion برای DFS (tree height معمولاً log n)

## جمع‌بندی

Tree traversals و BST را پیاده کردید — پایهٔ برای BST operations و balanced trees.

**جلسهٔ بعدی:** session-67 — BST Operations

## لینک‌های مرتبط
- session-59 — recursion برای traversal
- session-67 — BST insert/delete/search

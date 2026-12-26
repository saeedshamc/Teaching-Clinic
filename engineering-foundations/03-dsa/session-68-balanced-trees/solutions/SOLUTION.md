# راه‌حل‌ها — جلسهٔ ۶۸

۱. bf = height(left) - height(right) — باید در {-1,0,1}.
۲. LL → right rotation؛ RR → left rotation؛ در README diagram هست.
۳. delete: successor جایگزین، بعد rebalance upward — double rotation ممکن.
۴. treap: هر node priority تصادفی؛ insert با BST+heap property → rotations.
۵. sorted input به BST ساده → O(n) height؛ AVL → O(log n) — تست در test_avl.py.
۶. red-black: recoloring + rotations تا rules برقرار شود.
۷. B-tree: multi-way (t keys per node) → height کمتر → disk seeks کمتر.

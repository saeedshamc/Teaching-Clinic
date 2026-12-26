# راه‌حل‌ها — جلسهٔ ۶۷

۱. insert: recurse تا leaf؛ delete: 0/1 child → replace، 2 children → successor.
۲. iterative با while+parent tracking؛ recursive ساده‌تر ولی O(h) stack.
۳. successor: اگر right exists → leftmost of right؛ else parent tracking.
۴. inorder counter تا k؛ augmentation: هر node size/count ذخیره → O(log n).
۵. range check: node value باید در (min,max) باشد — نه فقط > parent.
۶. successor = smallest of right subtree؛ کپی value، delete در right.
۷. Morris traversal: threaded pointers، O(1) space.

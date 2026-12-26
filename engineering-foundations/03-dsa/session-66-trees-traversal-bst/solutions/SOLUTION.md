# راه‌حل‌ها — جلسهٔ ۶۶

۱. trace در README — preorder root-first، inorder left-root-right، postorder root-last.
۲. max_depth = 1+max(child depths)؛ diameter = max(left_height+right_height, child diameters).
۳. level_order با queue؛ zigzag با direction flag + deque.
۴. LCA در BST: اگر هر دو node در یک سمت‌اند برو آن سمت.
۵. serialize: preorder با 'None' marker؛ deserialize با index pointer.
۶. preorder+inorder: root=pre[0]، find در inorder → left/right recursion — iterative با stack + hash map.
۷. postorder→BST: sorted array + دو pointer (leapfrog).

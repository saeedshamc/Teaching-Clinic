from collections import deque

class TreeNode:
    __slots__=('val','left','right')
    def __init__(self,val=0,left=None,right=None):
        self.val=val;self.left=left;self.right=right

def build(values):
    """Build tree from level-order list (None = null)."""
    if not values or values[0] is None: return None
    root=TreeNode(values[0]);q=deque([root]);i=1
    while q and i<len(values):
        node=q.popleft()
        if i<len(values) and values[i] is not None: node.left=TreeNode(values[i]);q.append(node.left)
        i+=1
        if i<len(values) and values[i] is not None: node.right=TreeNode(values[i]);q.append(node.right)
        i+=1
    return root

def preorder(root):
    if not root: return []
    return [root.val]+preorder(root.left)+preorder(root.right)

def inorder(root):
    if not root: return []
    return inorder(root.left)+[root.val]+inorder(root.right)

def postorder(root):
    if not root: return []
    return postorder(root.left)+postorder(root.right)+[root.val]

def level_order(root):
    if not root: return []
    result=[];q=deque([root])
    while q:
        level=[]
        for _ in range(len(q)):
            node=q.popleft();level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        result.append(level)
    return result

def is_valid_bst(root,lo=float('-inf'),hi=float('inf')):
    if not root: return True
    if not (lo<root.val<hi): return False
    return is_valid_bst(root.left,lo,root.val) and is_valid_bst(root.right,root.val,hi)

def build_from_preorder_inorder(pre,ino):
    if not pre: return None
    root_val=pre[0];idx=ino.index(root_val)
    root=TreeNode(root_val)
    root.left=build_from_preorder_inorder(pre[1:1+idx],ino[:idx])
    root.right=build_from_preorder_inorder(pre[1+idx:],ino[idx+1:])
    return root

def max_depth(root):
    if not root: return 0
    return 1+max(max_depth(root.left),max_depth(root.right))

def diameter(root):
    best=[0]
    def height(node):
        if not node: return 0
        l=height(node.left);r=height(node.right)
        best[0]=max(best[0],l+r)
        return 1+max(l,r)
    height(root)
    return best[0]

def lowest_common_ancestor(root,p,q):
    if not root: return None
    if root.val==p or root.val==q: return root
    left=lowest_common_ancestor(root.left,p,q)
    right=lowest_common_ancestor(root.right,p,q)
    if left and right: return root
    return left or right

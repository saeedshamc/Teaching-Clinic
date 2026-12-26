class TreeNode:
    __slots__=('val','left','right')
    def __init__(self,val=0,left=None,right=None):
        self.val=val;self.left=left;self.right=right

def insert(root,x):
    if not root: return TreeNode(x)
    if x<root.val: root.left=insert(root.left,x)
    elif x>root.val: root.right=insert(root.right,x)
    return root

def search(root,x):
    while root:
        if x==root.val: return root
        root=root.left if x<root.val else root.right
    return None

def delete(root,x):
    if not root: return None
    if x<root.val: root.left=delete(root.left,x)
    elif x>root.val: root.right=delete(root.right,x)
    else:
        if not root.left: return root.right
        if not root.right: return root.left
        succ=root.right
        while succ.left: succ=succ.left
        root.val=succ.val
        root.right=delete(root.right,succ.val)
    return root

def successor(root,x):
    succ=None
    while root:
        if x<root.val: succ=root;root=root.left
        elif x>root.val: root=root.right
        else:
            if root.right:
                root=root.right
                while root.left: root=root.left
                return root
            return succ
    return None

def predecessor(root,x):
    pred=None
    while root:
        if x>root.val: pred=root;root=root.right
        elif x<root.val: root=root.left
        else:
            if root.left:
                root=root.left
                while root.right: root=root.right
                return root
            return pred
    return None

def kth_smallest(root,k):
    count=[0];result=[None]
    def inorder(node):
        if not node or result[0] is not None: return
        inorder(node.left)
        count[0]+=1
        if count[0]==k: result[0]=node.val;return
        inorder(node.right)
    inorder(root)
    return result[0]

def range_sum(root,low,high):
    if not root: return 0
    if root.val<low: return range_sum(root.right,low,high)
    if root.val>high: return range_sum(root.left,low,high)
    return root.val+range_sum(root.left,low,high)+range_sum(root.right,low,high)

class AVLNode:
    __slots__=('val','left','right','height')
    def __init__(self,val=0):
        self.val=val;self.left=None;self.right=None;self.height=1

def height(n): return n.height if n else 0
def update(n): n.height=1+max(height(n.left),height(n.right))
def balance(n): return height(n.left)-height(n.right) if n else 0

def rotate_right(y):
    x=y.left;T=x.right
    x.right=y;y.left=T
    update(y);update(x)
    return x

def rotate_left(x):
    y=x.right;T=y.left
    y.left=x;x.right=T
    update(x);update(y)
    return y

def rebalance(n):
    update(n);bf=balance(n)
    if bf>1:
        if balance(n.left)<0: n.left=rotate_left(n.left)
        return rotate_right(n)
    if bf<-1:
        if balance(n.right)>0: n.right=rotate_right(n.right)
        return rotate_left(n)
    return n

def insert(root,x):
    if not root: return AVLNode(x)
    if x<root.val: root.left=insert(root.left,x)
    else: root.right=insert(root.right,x)
    return rebalance(root)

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
    return rebalance(root)

def search(root,x):
    while root:
        if x==root.val: return root
        root=root.left if x<root.val else root.right
    return None

def inorder(root):
    if not root: return []
    return inorder(root.left)+[root.val]+inorder(root.right)

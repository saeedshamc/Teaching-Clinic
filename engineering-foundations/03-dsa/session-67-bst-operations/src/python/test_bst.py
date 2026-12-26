import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from bst import *

def build_bst(vals):
    root=None
    for v in vals: root=insert(root,v)
    return root

def test_insert_search():
    t=build_bst([5,3,7,1,4,6,8])
    assert search(t,4).val==4; assert search(t,9) is None
def test_delete_leaf():
    t=build_bst([5,3,7]);t=delete(t,3);assert search(t,3) is None
def test_delete_two_children():
    t=build_bst([5,3,7,1,4,6,8]);t=delete(t,5)
    assert search(t,5) is None
    # verify still valid BST via inorder sorted
    vals=[]
    def ino(n):
        if not n:return
        ino(n.left);vals.append(n.val);ino(n.right)
    ino(t);assert vals==sorted(vals)
def test_successor_pred():
    t=build_bst([5,3,7,1,4,6,8])
    assert successor(t,4).val==5; assert predecessor(t,4).val==3
    assert successor(t,8) is None; assert predecessor(t,1) is None
def test_kth():
    t=build_bst([5,3,7,1,4,6,8])
    assert kth_smallest(t,1)==1; assert kth_smallest(t,4)==5; assert kth_smallest(t,7)==8
def test_range_sum():
    t=build_bst([5,3,7,1,4,6,8])
    assert range_sum(t,3,7)==25

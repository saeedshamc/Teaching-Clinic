import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from trees import *

def test_traversals():
    t=build([4,2,6,1,3,5,7])
    assert preorder(t)==[4,2,1,3,6,5,7]
    assert inorder(t)==[1,2,3,4,5,6,7]
    assert postorder(t)==[1,3,2,5,7,6,4]
def test_level_order():
    t=build([3,9,20,None,None,15,7])
    assert level_order(t)==[[3],[9,20],[15,7]]
def test_bst_valid():
    assert is_valid_bst(build([5,1,6]))
    assert not is_valid_bst(build([5,1,4]))
def test_build_pre_ino():
    t=build_from_preorder_inorder([3,9,20,15,7],[9,3,15,20,7])
    assert preorder(t)==[3,9,20,15,7]
def test_depth_diameter():
    t=build([1,2,3,4,None,None,5])
    assert max_depth(t)==3
    assert diameter(t)==4
def test_lca():
    t=build([3,5,1,6,2,0,8,None,None,7,4])
    assert lowest_common_ancestor(t,5,1).val==3
    assert lowest_common_ancestor(t,5,4).val==5

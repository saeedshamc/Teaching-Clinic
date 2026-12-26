import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from avl import *

def test_insert_sorted():
    root=None
    for i in range(1,11): root=insert(root,i)
    assert height(root)<=5  # log2(10)~3.3, AVL bound ~1.44*log2(11)~5
    assert inorder(root)==list(range(1,11))
def test_random_balance():
    random.seed(42)
    vals=[random.randint(0,1000) for _ in range(100)]
    root=None
    for v in vals: root=insert(root,v)
    assert abs(balance(root))<=1
    assert height(root)<=10  # ~1.44*log2(101)≈9.5
    assert sorted(inorder(root))==sorted(vals)
def test_delete():
    root=None
    for v in [5,3,7,1,4,6,8,2,9]: root=insert(root,v)
    root=delete(root,5)
    assert search(root,5) is None
    assert abs(balance(root))<=1
    # verify BST property
    vals=inorder(root);assert vals==sorted(vals)
def test_search():
    root=None
    for v in [5,3,7,1,4,6,8]: root=insert(root,v)
    assert search(root,4).val==4;assert search(root,9) is None

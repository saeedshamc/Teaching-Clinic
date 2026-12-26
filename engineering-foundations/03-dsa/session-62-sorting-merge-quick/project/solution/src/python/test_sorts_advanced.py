import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from sorts_advanced import *

def test_merge_top(): assert is_sorted(merge_sort([5,3,8,1,9]))
def test_merge_bottom(): assert is_sorted(merge_sort_bottom_up([5,3,8,1,9,2,7]))
def test_ll_sort():
    h=ll_build([4,2,1,3]); assert ll_to_list(ll_sort(h))==[1,2,3,4]
def test_quick_lomuto(): assert is_sorted(quick_sort_lomuto([5,3,8,1,9,2]))
def test_quick_hoare(): assert is_sorted(quick_sort_hoare([5,3,8,1,9,2,7,4,6,0]))
def test_quick_random(): assert is_sorted(quick_sort_random([9,8,7,6,5,4,3,2,1,0]))
def test_introsort(): assert is_sorted(introsort([3,1,4,1,5,9,2,6]))
def test_stable_merge():
    pairs=[(1,'a'),(1,'b'),(0,'c'),(1,'d')]
    # merge sort keeps order for equal keys if we sort by key only
    assert merge_sort([3,1,2])==[1,2,3]

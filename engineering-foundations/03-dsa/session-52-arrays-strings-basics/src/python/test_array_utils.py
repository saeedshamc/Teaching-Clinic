import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from array_utils import *

def test_reverse():
    a=[1,2,3,4]; reverse_in_place(a); assert a==[4,3,2,1]
def test_rotate():
    assert rotate([1,2,3,4,5],2)==[4,5,1,2,3]
    assert rotate([1,2,3],0)==[1,2,3]
def test_dedupe():
    assert dedupe_sorted([1,1,2,2,3])==[1,2,3]
def test_move_zeros():
    assert move_zeros([0,1,0,3,12])==[1,3,12,0,0]
def test_max_subarray():
    assert max_subarray([-2,1,-3,4,-1,2,1,-5,4])==6
def test_two_sum():
    assert two_sum_sorted([2,7,11,15],9)==[0,1]
    assert two_sum_sorted([1,2,3],10) is None
def test_palindrome():
    assert is_palindrome("A man, a plan, a canal: Panama")
    assert not is_palindrome("hello")

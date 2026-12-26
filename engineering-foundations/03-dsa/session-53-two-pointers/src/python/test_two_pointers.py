import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from two_pointers import *

def test_two_sum(): assert two_sum_sorted([2,7,11,15],9)==[0,1]
def test_two_sum_none(): assert two_sum_sorted([1,2,3],10) is None
def test_three_sum():
    r=sorted(three_sum([-1,0,1,2,-1,-4]))
    assert r==[[-1,-1,2],[-1,0,1]]
def test_container(): assert container_water([1,8,6,2,5,4,8,3,7])==49
def test_palindrome(): assert is_palindrome_two_ptr("A man, a plan, a canal: Panama")
def test_dedupe(): assert remove_duplicates([1,1,2,2,3,3,3])==[1,2,3]
def test_colors(): assert sort_colors([2,0,2,1,1,0])==[0,0,1,1,2,2]

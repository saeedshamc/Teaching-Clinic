import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from basic_sorts import *

def test_bubble(): assert bubble_sort([5,3,8,1])==[1,3,5,8]
def test_selection(): assert selection_sort([5,3,8,1])==[1,3,5,8]
def test_insertion(): assert insertion_sort([5,3,8,1])==[1,3,5,8]
def test_sorted_input():
    assert insertion_sort([1,2,3,4])==[1,2,3,4]
def test_random():
    random.seed(42); a=[random.randint(0,100) for _ in range(50)]
    assert is_sorted(insertion_sort(a)) and is_sorted(bubble_sort(a)) and is_sorted(selection_sort(a))

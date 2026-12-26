import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from divide_conquer import *

def test_merge_sort(): assert merge_sort([5,2,8,1,9,3])==[1,2,3,5,8,9]
def test_quick(): assert quick_sort([5,2,8,1,9,3])==[1,2,3,5,8,9]
def test_power(): assert power_divide(2,10)==1024
def test_inversions(): assert count_inversions([2,4,1,3,5])==3
def test_master(): assert 'log n' in master_theorem(2,2,1)

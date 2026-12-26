import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from recursion import *

def test_factorial(): assert factorial(5)==120
def test_fib(): assert fib_naive(10)==55; assert fib_memo(50)==12586269025
def test_power(): assert power(2,10)==1024; assert power(3,-1)==1/3
def test_sum_digits(): assert sum_digits(12345)==15
def test_palindrome(): assert is_palindrome_rec("racecar") and not is_palindrome_rec("hello")
def test_bs(): assert binary_search_rec([1,3,5,7,9],5)==2; assert binary_search_rec([1,3],4)==-1
def test_height():
    t=TreeNode(1,TreeNode(2),TreeNode(3,TreeNode(4)))
    assert tree_height(t)==3
def test_mergesort(): assert merge_sort_rec([3,1,4,1,5,9,2,6])==[1,1,2,3,4,5,6,9]

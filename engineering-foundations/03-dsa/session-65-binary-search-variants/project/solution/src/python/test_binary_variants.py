import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from binary_variants import *

def test_bounds():
    a=[1,2,2,2,3,4,4,4,5]
    assert lower_bound(a,4)==5; assert upper_bound(a,4)==8
def test_insert(): assert search_insert([1,3,5,6],5)==2; assert search_insert([1,3,5,6],2)==1; assert search_insert([1,3,5,6],7)==4
def test_dups(): assert search_with_duplicates([1,2,2,2,3],2)==1
def test_eating(): assert min_eating_speed([3,6,7,11],8)==4
def test_split(): assert split_array_largest_sum([7,2,5,10,8],2)==18
def test_cows(): assert aggressive_cows([1,2,4,8,9],3)==3
def test_median(): assert median_sorted_arrays([1,3],[2])==2.0; assert median_sorted_arrays([1,2],[3,4])==2.5

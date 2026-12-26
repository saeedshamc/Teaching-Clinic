import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from dp_classic import *

def test_lis():
    assert longest_increasing_subsequence([10,9,2,5,3,7,101,18]) == 4
    assert lis_binary_search([10,9,2,5,3,7,101,18]) == 4
    assert longest_increasing_subsequence([]) == 0

def test_lcs():
    assert longest_common_subsequence("abcde", "ace") == 3
    assert longest_common_subsequence("abc", "def") == 0

def test_edit_distance():
    assert edit_distance("kitten", "sitting") == 3
    assert edit_distance("", "abc") == 3
    assert edit_distance("abc", "abc") == 0

def test_max_subarray():
    assert max_subarray([-2,1,-3,4,-1,2,1,-5,4]) == 6
    assert max_subarray([1]) == 1
    assert max_subarray([-1,-2,-3]) == -1

def test_max_product():
    assert max_product_subarray([2,3,-2,4]) == 6
    assert max_product_subarray([-2,0,-1]) == 0

def test_unique_paths():
    assert unique_paths(3, 7) == 28
    assert unique_paths(1, 1) == 1

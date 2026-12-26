import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from advanced import *

def test_lru():
    cache = LRUCache(2)
    cache.put(1, 1); cache.put(2, 2)
    assert cache.get(1) == 1
    cache.put(3, 3)  # evicts 2
    assert cache.get(2) == -1
    assert cache.get(3) == 3

def test_min_window():
    assert min_window("ADOBECODEBANC", "ABC") == "BANC"
    assert min_window("a", "a") == "a"
    assert min_window("a", "aa") == ""

def test_longest_consecutive():
    assert longest_consecutive([100,4,200,1,3,2]) == 4
    assert longest_consecutive([0,3,7,2,5,8,4,6,0,1]) == 9

def test_sliding_window_max():
    assert sliding_window_max([1,3,-1,-3,5,3,6,7], 3) == [3,3,5,5,6,7]

import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from knapsack import *

def test_knapsack_01():
    weights = [1, 3, 4, 5]
    values = [1, 4, 5, 7]
    assert knapsack_01(weights, values, 7) == 9  # items 2+3 (5+4) or 1+2+3 (1+4+5=10? no)
    # actually: weights[1]+weights[2]=3+4=7, values=4+5=9; or weights[3]+weights[0]=5+1=6<7
    # best: weights[1]+weights[3]=3+5=8>7; weights[0]+weights[1]+weights[2]=1+3+4=8>7
    # weights[0]+weights[2]+weights[3]=1+4+5=10>7; weights[1]+weights[2]=7 exact → 9
    assert knapsack_01_space(weights, values, 7) == 9

def test_unbounded():
    assert unbounded_knapsack([1, 3, 4], [1, 4, 5], 7) == 9

def test_subset_sum():
    assert subset_sum([1, 2, 3, 4], 6)
    assert not subset_sum([2, 4, 6], 5)

def test_coin_change():
    assert coin_change([1, 2, 5], 11) == 3  # 5+5+1
    assert coin_change([2], 3) == -1
    assert coin_change_ways([1, 2, 5], 11) == 11

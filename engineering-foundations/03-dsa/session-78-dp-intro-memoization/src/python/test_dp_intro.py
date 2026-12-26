import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from dp_intro import *

def test_fib():
    assert fib_memo(10) == 55
    assert fib_dp(10) == 55
    assert fib_naive(10) == 55

def test_climbing():
    assert climbing_stairs(2) == 2
    assert climbing_stairs(3) == 3
    assert climbing_stairs(5) == 8

def test_house_robber():
    assert house_robber([1,2,3,1]) == 4
    assert house_robber([2,7,9,3,1]) == 12
    assert house_robber([]) == 0

def test_min_cost():
    assert min_cost_climbing_stairs([10,15,20]) == 15
    assert min_cost_climbing_stairs([1,100,1,1,1,100,1,1,100,1]) == 6

def test_decode_ways():
    assert decode_ways("12") == 2
    assert decode_ways("226") == 3
    assert decode_ways("0") == 0

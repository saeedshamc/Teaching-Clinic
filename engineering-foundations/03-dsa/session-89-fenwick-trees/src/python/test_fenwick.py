import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from fenwick import *

def test_basic():
    ft = FenwickTree([1, 2, 3, 4, 5])
    assert ft.query(0) == 1
    assert ft.query(2) == 6
    assert ft.query(4) == 15
    assert ft.range_query(1, 3) == 9

def test_update():
    ft = FenwickTree([1, 2, 3, 4, 5])
    ft.update(2, 10)  # arr[2] += 10 → [1,2,13,4,5]
    assert ft.query(4) == 25
    assert ft.range_query(2, 2) == 13

def test_fenwick_2d():
    matrix = [[1,2,3],[4,5,6],[7,8,9]]
    ft = FenwickTree2D(matrix)
    assert ft.query(0, 0) == 1
    assert ft.query(2, 2) == 45
    assert ft.range_query(0, 0, 1, 1) == 12

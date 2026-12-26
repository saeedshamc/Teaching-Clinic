import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from backtracking import *

def test_subsets():
    result = subsets([1, 2, 3])
    assert len(result) == 8  # 2^3
    assert [] in result
    assert [1,2,3] in result

def test_permutations():
    result = permutations([1, 2, 3])
    assert len(result) == 6  # 3!
    assert [1,2,3] in result
    assert [3,2,1] in result

def test_combination_sum():
    result = combination_sum([2, 3, 6, 7], 7)
    assert [2,2,3] in result or sorted([2,2,3]) in [sorted(x) for x in result]
    assert len(result) >= 2  # [2,2,3] and [7]

def test_n_queens():
    result = n_queens(4)
    assert len(result) == 2  # known: 2 solutions for n=4

def test_generate_parentheses():
    result = generate_parentheses(3)
    assert len(result) == 5  # Catalan number C(3) = 5
    assert '()()()' in result
    assert '((()))' in result
    assert '(())()' in result

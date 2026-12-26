import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from backtrack_patterns import *

def test_word_search():
    board = [['A','B','C','E'],
             ['S','F','C','S'],
             ['A','D','E','E']]
    assert word_search(board, 'ABCCED')
    assert not word_search(board, 'ABCB')

def test_sudoku():
    board = [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ]
    assert solve_sudoku(board)
    # verify solution
    for row in board:
        assert sorted(row) == list(range(1,10))

def test_letter_combinations():
    result = letter_combinations(None, '23')
    assert len(result) == 9  # 3*3
    assert 'ad' in result
    assert 'cf' in result

def test_maze_solve():
    maze = [[0,0,1,0,0],
            [1,0,1,0,1],
            [0,0,0,0,0],
            [1,1,1,0,1],
            [0,0,0,0,0]]
    path = maze_solve(maze, (0,0), (4,4))
    assert path is not None
    assert path[0] == (0,0)
    assert path[-1] == (4,4)

def test_rat_in_maze():
    maze = [[1,0,0,0],
            [1,0,1,1],
            [1,0,0,0],
            [1,1,1,0]]
    path = rat_in_maze(maze)
    assert path is not None
    assert path[-1] == (3,3)

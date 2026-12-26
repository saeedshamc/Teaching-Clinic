import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from greedy import *

def test_activity_selection():
    start = [1, 3, 0, 5, 8, 5]
    end = [4, 5, 6, 7, 9, 9]
    selected = activity_selection(start, end)
    assert len(selected) >= 3  # activities 0, 1(or 5), 3(or 4)

def test_jump_game():
    assert jump_game([2,3,1,1,4])
    assert not jump_game([3,2,1,0,4])
    assert jump_game([0])

def test_jump_game_ii():
    assert jump_game_ii([2,3,1,1,4]) == 2
    assert jump_game_ii([2,3,0,1,4]) == 2

def test_coin_greedy():
    # greedy works for canonical coins
    assert coin_change_greedy([1,5,10,25], 41) == 4  # 25+10+5+1
    # greedy fails for [1,3,4] amount 6: greedy gives 4+1+1=3, optimal 3+3=2
    assert coin_change_greedy([1,3,4], 6) == 3  # greedy result (not optimal)

def test_meeting_rooms():
    assert meeting_rooms([[0,30],[5,10],[15,20]]) == 2
    assert meeting_rooms([[7,10],[2,4],[15,20],[8,12]]) == 2
    assert meeting_rooms([]) == 0

def test_greedy_knapsack():
    weights = [10, 20, 30]
    values = [60, 100, 120]
    # ratios: 6, 5, 4 → take 10+20 = 180 value, weight 30
    result = greedy_knapsack(weights, values, 50)
    assert result >= 160  # 60+100=160 or fractional

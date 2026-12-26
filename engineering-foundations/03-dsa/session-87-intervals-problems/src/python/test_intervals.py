import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from intervals import *

def test_merge_intervals():
    assert merge_intervals([[1,3],[2,6],[8,10],[15,18]]) == [[1,6],[8,10],[15,18]]
    assert merge_intervals([[1,4],[4,5]]) == [[1,5]]
    assert merge_intervals([]) == []

def test_insert_interval():
    result = insert_interval([[1,3],[6,9]], [2,5])
    assert result == [[1,5],[6,9]]

def test_min_meeting_rooms():
    assert min_meeting_rooms([[0,30],[5,10],[15,20]]) == 2
    assert min_meeting_rooms([[7,10],[2,4],[15,20],[8,12]]) == 2
    assert min_meeting_rooms([[1,5],[2,6],[3,7],[4,8]]) == 4

def test_non_overlapping():
    assert non_overlapping_intervals([[1,2],[2,3],[3,4],[1,3]]) == 1
    assert non_overlapping_intervals([[1,10],[2,3],[4,5],[6,7]]) == 1

def test_interval_intersection():
    a = [[1,3],[5,9],[10,12]]
    b = [[2,4],[6,8],[12,15]]
    assert interval_intersection(a, b) == [[2,3],[6,8],[12,12]]

def test_can_attend():
    assert can_attend_meetings([[0,5],[5,10],[15,20]])
    assert not can_attend_meetings([[0,5],[3,8]])

import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import build_from_edges
from bfs import *

def test_bfs_order():
    g = build_from_edges(6, [(0,1,1),(0,2,1),(1,3,1),(2,4,1),(3,5,1),(4,5,1)])
    order = bfs(g, 0)
    assert order[0] == 0
    assert set(order) == {0,1,2,3,4,5}

def test_levels():
    g = build_from_edges(4, [(0,1,1),(0,2,1),(1,3,1),(2,3,1)])
    levels = bfs_levels(g, 0)
    assert levels[0] == [0]
    assert sorted(levels[1]) == [1,2]
    assert levels[2] == [3]

def test_shortest_path():
    g = build_from_edges(6, [(0,1,1),(0,2,1),(1,3,1),(2,4,1),(3,5,1),(4,5,1),(1,4,1)])
    path = bfs_shortest_path(g, 0, 5)
    assert path is not None and path[0] == 0 and path[-1] == 5
    assert len(path) <= 4  # 0-1-4-5 or 0-2-4-5

def test_distances():
    g = build_from_edges(4, [(0,1,1),(1,2,1),(2,3,1)])
    d = bfs_distances(g, 0)
    assert d == {0:0, 1:1, 2:2, 3:3}

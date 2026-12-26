import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import Graph
from topo import *

def test_kahn_basic():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('A','D'); g.add_edge('D','C')
    order = topo_sort_kahn(g)
    assert order is not None
    assert order.index('A') < order.index('B') < order.index('C')
    assert order.index('A') < order.index('D') < order.index('C')

def test_kahn_cycle():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('C','A')
    assert topo_sort_kahn(g) is None

def test_dfs_topo():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('A','D'); g.add_edge('D','C')
    order = topo_sort_dfs(g)
    assert order.index('A') < order.index('B') < order.index('C')

def test_course_schedule():
    assert course_schedule(2, [(1,0)])  # 1->0 means course 1 before 0? depends on convention
    assert course_schedule(4, [(1,0),(2,1),(3,2)])
    assert not course_schedule(2, [(1,0),(0,1)])  # cycle

def test_find_cycle():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('C','A')
    cycle = find_cycle(g)
    assert cycle is not None
    assert len(cycle) >= 2

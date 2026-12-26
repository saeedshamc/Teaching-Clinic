import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import Graph, build_from_edges
from dfs import *

def test_dfs_recursive():
    g = build_from_edges(6, [(0,1,1),(0,2,1),(1,3,1),(2,4,1),(3,5,1),(4,5,1)])
    order = dfs_recursive(g, 0)
    assert order[0] == 0
    assert set(order) == {0,1,2,3,4,5}

def test_dfs_iterative():
    g = build_from_edges(6, [(0,1,1),(0,2,1),(1,3,1),(2,4,1),(3,5,1),(4,5,1)])
    order = dfs_iterative(g, 0)
    assert set(order) == {0,1,2,3,4,5}
    assert order[0] == 0

def test_has_path():
    g = build_from_edges(4, [(0,1,1),(1,2,1),(2,3,1)])
    assert dfs_has_path(g, 0, 3)
    g2 = build_from_edges(4, [(0,1,1),(2,3,1)])
    assert not dfs_has_path(g2, 0, 3)

def test_cycle_detect():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('C','A')
    assert dfs_cycle_detect(g)
    g2 = Graph()
    g2.add_edge('A','B'); g2.add_edge('B','C')
    assert not dfs_cycle_detect(g2)

def test_topological_sort():
    g = Graph()
    # DAG: A->B->C, A->D->C
    g.add_edge('A','B'); g.add_edge('B','C'); g.add_edge('A','D'); g.add_edge('D','C')
    topo = dfs_topological_sort(g)
    # A must come before B and D; B and D before C
    assert topo.index('A') < topo.index('B') < topo.index('C')
    assert topo.index('A') < topo.index('D') < topo.index('C')

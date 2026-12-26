import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import *

def test_basic():
    g = Graph()
    g.add_edge('A','B'); g.add_edge('B','C')
    assert g.degree('A') == 1
    assert set(g.vertices()) == {'A','B','C'}

def test_undirected():
    g = Graph(); g.add_undirected('X','Y')
    assert g.degree('X') == 1 and g.degree('Y') == 1

def test_build_from_edges():
    g = build_from_edges(4, [(0,1,5),(1,2,3),(2,3,1)])
    assert g.degree(1) == 2

def test_has_path():
    g = build_from_edges(4, [(0,1,1),(1,2,1),(2,3,1)])
    assert has_path(g, 0, 3)
    g2 = build_from_edges(4, [(0,1,1),(2,3,1)])
    assert not has_path(g2, 0, 3)

def test_components():
    g = Graph()
    g.add_undirected('a','b'); g.add_undirected('c','d')
    comps = connected_components(g)
    assert len(comps) == 2
    assert sorted(sorted(c) for c in comps) == [['a','b'],['c','d']]

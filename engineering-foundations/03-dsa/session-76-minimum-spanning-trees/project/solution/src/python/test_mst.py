import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import Graph
from mst import *

def test_union_find():
    uf = UnionFind()
    assert uf.union('A','B')
    assert uf.union('B','C')
    assert not uf.union('A','C')  # already connected
    assert uf.find('A') == uf.find('C')

def test_kruskal():
    g = Graph()
    g.add_undirected('A','B',4); g.add_undirected('B','C',8)
    g.add_undirected('C','D',7); g.add_undirected('D','A',9)
    g.add_undirected('A','C',11); g.add_undirected('B','D',17)
    edges, weight = kruskal(g)
    assert len(edges) == 3  # 4 nodes → 3 edges
    assert weight == 19  # 4+7+8

def test_prim():
    g = Graph()
    g.add_undirected('A','B',4); g.add_undirected('B','C',8)
    g.add_undirected('C','D',7); g.add_undirected('D','A',9)
    g.add_undirected('A','C',11); g.add_undirected('B','D',17)
    edges, weight = prim(g, 'A')
    assert len(edges) == 3
    assert weight == 19

def test_disconnected():
    g = Graph()
    g.add_undirected('A','B',1)
    g.add_undirected('C','D',2)
    edges, weight = kruskal(g)
    # MST for disconnected → forest; our impl returns 2 edges (one per component)
    assert len(edges) == 2

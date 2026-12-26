import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from graphs import Graph
from shortest import *

def test_dijkstra():
    g = Graph()
    g.add_edge('A','B',4); g.add_edge('A','C',2)
    g.add_edge('B','C',1); g.add_edge('C','B',3)
    g.add_edge('B','D',5); g.add_edge('C','D',8)
    dist = dijkstra(g, 'A')
    assert dist['A'] == 0
    assert dist['B'] == 4
    assert dist['D'] == 9  # A->B->D = 4+5=9

def test_dijkstra_path():
    g = Graph()
    g.add_edge('A','B',1); g.add_edge('B','C',2); g.add_edge('A','C',10)
    path, dist = dijkstra_path(g, 'A', 'C')
    assert path == ['A','B','C']
    assert dist == 3

def test_bellman_ford():
    g = Graph()
    g.add_edge('A','B',-1); g.add_edge('B','C',3); g.add_edge('A','C',4)
    dist, has_neg = bellman_ford(g, 'A')
    assert not has_neg
    assert dist['C'] == 2  # A->B->C = -1+3=2 < 4

def test_negative_cycle():
    g = Graph()
    g.add_edge('A','B',1); g.add_edge('B','C',-3); g.add_edge('C','A',1)
    dist, has_neg = bellman_ford(g, 'A')
    assert has_neg

def test_floyd_warshall():
    g = Graph()
    g.add_edge('A','B',3); g.add_edge('B','C',1); g.add_edge('A','C',10)
    result = floyd_warshall(g)
    assert result['A']['C'] == 4  # A->B->C = 3+1=4 < 10

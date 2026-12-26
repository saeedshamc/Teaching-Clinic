import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from unionfind import *

def test_basic():
    uf = UnionFind()
    assert uf.union('A','B')
    assert uf.union('B','C')
    assert not uf.union('A','C')
    assert uf.connected('A','C')
    assert not uf.connected('A','D')

def test_components():
    uf = UnionFind(['A','B','C','D','E'])
    uf.union('A','B'); uf.union('C','D')
    assert uf.count_components() == 3
    comps = uf.get_components()
    assert sorted(sorted(c) for c in comps) == [['A','B'],['C','D'],['E']]

def test_component_size():
    uf = UnionFind()
    uf.union('A','B'); uf.union('C','D'); uf.union('A','C')
    assert uf.component_size('A') == 4

def test_accounts_merge():
    accounts = [
        ["John","john@example.com","john@work.com"],
        ["Mary","mary@example.com"],
        ["John","john@other.com","john@example.com"],
        ["John","john@work.com"],
    ]
    result = accounts_merge(accounts)
    # All John's accounts should merge
    john_groups = [g for g in result if g[0] == "John"]
    assert len(john_groups) == 1
    assert len(john_groups[0]) == 4  # name + 3 emails
    mary = [g for g in result if g[0] == "Mary"]
    assert len(mary) == 1

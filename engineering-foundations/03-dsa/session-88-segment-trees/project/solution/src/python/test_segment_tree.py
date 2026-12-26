import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from segment_tree import *

def test_basic_query():
    st = SegmentTree([1, 3, 5, 7, 9, 11])
    assert st.query(0, 5) == 36
    assert st.query(1, 3) == 15
    assert st.query(2, 2) == 5

def test_update():
    st = SegmentTree([1, 2, 3, 4, 5])
    st.update(2, 10)  # arr becomes [1,2,10,4,5]
    assert st.query(0, 4) == 22
    assert st.query(2, 2) == 10

def test_lazy_range_update():
    st = SegmentTreeLazy([1, 2, 3, 4, 5])
    st.range_update(1, 3, 10)  # [1, 12, 13, 14, 5]
    assert st.query(0, 4) == 45
    assert st.query(1, 3) == 39
    st.range_update(0, 4, 1)  # [2, 13, 14, 15, 6]
    assert st.query(0, 4) == 50

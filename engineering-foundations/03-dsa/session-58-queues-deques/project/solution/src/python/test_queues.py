import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from queues import *

def test_queue():
    q=Queue(); q.enqueue(1); q.enqueue(2); assert q.dequeue()==1; assert q.peek()==2
def test_sliding(): assert max_sliding_window([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7]
def test_circular():
    cb=CircularBuffer(3); cb.push(1); cb.push(2); cb.push(3); assert cb.is_full(); assert cb.pop()==1; assert cb.push(4); assert cb.pop()==2
def test_kth(): assert kth_largest([3,2,1,5,6,4],2)==5
def test_bfs():
    g={0:[1,2],1:[0,3],2:[0,3],3:[1,2]}
    assert bfs_levels(g,0)==[[0],[1,2],[3]]

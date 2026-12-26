import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from heaps import *

def test_heap():
    h=MinHeap()
    for x in [5,3,8,1,9,2]: h.push(x)
    assert [h.pop() for _ in range(6)]==[1,2,3,5,8,9]
def test_maxheap():
    h=MaxHeap();h.push(1);h.push(5);h.push(3)
    assert h.pop()==5;assert h.peek()==3
def test_heap_sort(): assert heap_sort([4,10,3,5,1])==[1,3,4,5,10]
def test_topk(): assert top_k_largest([3,2,1,5,6,4],2)==[6,5]
def test_merge_k():
    lists=[[1,4,7],[2,5,8],[3,6,9]]
    assert merge_k_sorted(lists)==[1,2,3,4,5,6,7,8,9]
def test_kth(): assert kth_largest([3,2,1,5,6,4],2)==5
def test_median_stream():
    add,med=median_stream()
    for x in [5,15,1,3]: add(x)
    assert med()==4.0

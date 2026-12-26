import sys,os,random; sys.path.insert(0,os.path.dirname(__file__))
from advanced_sorts import *

def test_heap(): assert heap_sort([4,10,3,5,1])==[1,3,4,5,10]
def test_counting(): assert counting_sort([4,2,2,8,3,3,1])==[1,2,2,3,3,4,8]
def test_radix(): assert radix_sort([170,45,75,90,802,24,2,66])==[2,24,45,66,75,90,170,802]
def test_bucket(): 
    a=[0.42,0.32,0.33,0.52,0.37,0.47,0.51]
    assert is_sorted(bucket_sort(a))
def test_random_ints():
    random.seed(1);a=[random.randint(0,999) for _ in range(200)]
    assert is_sorted(heap_sort(a)) and is_sorted(counting_sort(a)) and is_sorted(radix_sort(a))

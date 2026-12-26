import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from classify import classify

def gen_linear(n): return [(i, i*5) for i in [10,100,1000,5000]]
def gen_quad(n): return [(i, i*i) for i in [10,100,1000,2000]]
def gen_log(n): return [(i, math.log2(i)) for i in [16,256,4096,65536]]
def gen_nlogn(n): return [(i, i*math.log2(i)) for i in [10,100,1000,5000]]

def test_linear():
    assert classify(gen_linear(0)) == 'O(n)'
def test_quadratic():
    assert classify(gen_quad(0)) == 'O(n^2)'
def test_log():
    assert classify(gen_log(0)) == 'O(log n)'
def test_nlogn():
    assert classify(gen_nlogn(0)) == 'O(n log n)'
